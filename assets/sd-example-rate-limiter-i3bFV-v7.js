const e={id:"sd-example-rate-limiter",unitId:"design-worked-examples",order:2,title:"Worked example: rate limiter",summary:"A rate limiter decides, for each client and each rule, whether a request may go ahead or must be rejected because the client is sending too many. This lesson teaches the main algorithms, with the token bucket traced by hand, then walks the full interview design: where the limiter sits, why its state lives in Redis, how to stop two servers racing past the limit, and what to do when Redis is down. It is small enough to finish in one interview and shows up inside almost every other design.",keyPoints:["Algorithms: fixed window, sliding window log, sliding window counter, token bucket and leaky bucket; lead with the token bucket.","Token bucket: capacity B, refilled at R tokens per second; each request takes a token and an empty bucket means reject, so bursts up to B are allowed while the long-run rate is capped at R.","Store tokens and last refill time per client and compute the refill lazily on each request, in Redis so every API server shares one view.","Two servers reading and then writing a shared counter can both allow the 101st request; make check-and-update one atomic step with INCR plus EXPIRE or a Lua script.","Reject with HTTP 429 plus Retry-After and rate-limit headers so clients back off.","When Redis is unreachable, fail open (stay available, lose protection) or fail closed (protect backends, reject real users); choose by what the limiter protects and say so."],body:"",resources:[{title:"Hello Interview: Rate limiter (low-level design breakdown)",url:"https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/rate-limiter",type:"article",free:!0},{title:"System Design Primer (GitHub)",url:"https://github.com/donnemartin/system-design-primer",type:"article",free:!0},{title:"MDN: 429 Too Many Requests",url:"https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429",type:"article",free:!0}],video:{youtubeId:"YXkOdWBwqaA",title:"Rate Limiter System Design: Token Bucket, Leaky Bucket, Scaling",channel:"ByteByteGo"},check:[{q:"Explain how a token bucket lets a client burst while still enforcing an average rate, and say how you would store it per client.",rubric:["Bucket has capacity B and refills at R tokens per second; each request consumes a token and empty means reject","Bursts up to B are allowed while the long-run rate is capped at R","Store tokens and last refill time per client and compute the refill lazily on each request","Keep state in Redis so all API servers share one view of the client"]},{q:"Two API servers both read a counter at 99, both allow, and 101 requests go through against a limit of 100. Explain the bug and the fix.",rubric:["It is a read-modify-write race across servers on shared state","Make the operation atomic in Redis with INCR plus EXPIRE or a Lua script","Explain that atomicity means the check and update happen as one step","Note that a small over-admission may be acceptable, but say so explicitly"]},{q:"Redis becomes unreachable. Should the limiter fail open or fail closed, and how would you argue for your choice in an interview?",rubric:["Fail open keeps the product available but removes protection; fail closed protects backends but rejects legitimate traffic","Choice depends on what the limiter protects: abuse prevention versus paid quota enforcement","State the choice explicitly and mention it is a conscious trade-off","Mention returning 429 with Retry-After headers so clients can back off"]}],bites:[{emoji:"🥖",title:"Three loaves per customer",body:`A popular bakery has a rule: **three loaves per customer**, so one person can't buy the lot and resell it. Without the rule, one greedy buyer empties the shelves and nobody else gets bread. 😤

But rules are easy to get wrong:
- **"Three per day, counted from midnight."** Someone buys three at 11:59 pm and three more at 12:01 am. Six loaves in two minutes. 🕛
- **Four tills, each keeping its own tally.** A customer visits each till in turn and walks out with twelve.

Websites and apps face exactly this problem. One misbehaving program, an app stuck repeating the same request by mistake, or an attacker can send **thousands of requests a second**, slowing the service for everyone or running up huge costs.

A **rate limiter** is the bouncer at the door 🕴️: it counts how many requests each sender makes and turns away the excess. Paid services also use it to enforce plans: *"the free plan gets 100 calls a minute"*.

It's small enough to design fully in one interview, and it shows up **inside almost every other design**, so it's worth knowing cold.

**In this lesson you'll learn to:**
- explain five ways of counting, and why the "token bucket" is the one to lead with,
- trace a token bucket by hand and in code,
- design a limiter shared by many servers without the "four tills" loophole,
- fix a sneaky timing problem where two servers both let one request too many through,
- and argue what should happen when the limiter itself breaks.`,words:["rate limiter"],quiz:{q:"In the bakery, what's wrong with each of four tills keeping its own tally?",options:["Nothing, it's fairer","A customer can visit every till and get four times the limit","Tills can't count past three"],answer:1,why:"Separate tallies don't know about each other, so 3 loaves per till becomes 12 loaves per customer. Computers behind several servers have the same problem."}},{emoji:"🍽️",title:"The cast: clients, servers, APIs",explain:{what:"A client sends requests to a server's API endpoints. To limit a client you must identify it, usually by API key, user id or IP address.",how:"Each request carries something identifying its sender, such as an API key, a logged-in user id, or the IP address it came from. The limiter counts requests per identity.",why:"You can only stop the greedy customer if you can tell customers apart. The choice of identity decides who shares a limit."},body:`First, the words. Picture a shop counter.

- A **server** is a computer, or the program on it, that receives messages and answers them. The shop counter.
- A **request** is one of those messages: "search for trainers". An order.
- A **response** is the answer the server sends back. The goods handed over.
- An **API** is the list of requests a service accepts and what each returns. The menu on the wall. Each item on that menu, like \`/search\`, is called an **endpoint**.
- A **client** is whoever sends requests: an app, a website, or a **script** (a small program that runs by itself, often sending requests automatically).

To limit someone, you first need to **recognise** them. Three common ways:

| Identify by | What it is | Analogy |
|---|---|---|
| **API key** | a secret code given to each customer of a paid service, sent with every request | a membership card |
| user id | the account number of a logged-in user | your name on the loyalty list |
| **IP address** | the numeric network address a request comes from, like 203.0.113.7 | the street address on an envelope |

API keys and user ids are precise. IP addresses work even for people who aren't logged in, but many people can share one (a whole office or café), so they're blunter. Many systems use several at once: *"100 a minute per user AND 1,000 a minute per IP address."*

From here on, "client" just means "whoever we're counting".`,words:["server","request","response","API","endpoint","client","script","API key","IP address"],quiz:{q:"Why are IP addresses a blunter way to identify clients than API keys?",options:["IP addresses change every second","Many people, like a whole office, can share one IP address","IP addresses are secret"],answer:1,why:"Everyone behind one office or café connection can appear as the same IP address, so they'd share one limit. An API key belongs to one customer."}},{emoji:"🕴️",title:"What exactly does a rate limiter decide?",explain:{what:"A rate limiter decides, for each request, whether the client is still within its rule, such as 100 requests per minute per endpoint.",how:"It keeps a little counting state per client and rule, updates it on each request, and either lets the request through or rejects it with an error.",why:"It keeps the service fair, protects it from floods and attacks, controls costs and enforces paid quotas, while still letting normal bursts through."},body:`A rate limiter answers one question, for every request:

> **Given this client's recent history, is one more request allowed?**

A rule looks like: *"at most **N** requests per **time window**, per client, per endpoint."* For example, *100 requests per minute on \`/search\`*. A **time window** is just the stretch of time you count over: a second, a minute, a day.

If the answer is yes, the request goes ahead. If no, it's **rejected** with an error, quickly and cheaply, before it can use up any real work.

Why have one?
- **Fairness:** one client can't hog the service. 🧺
- **Protection:** an attacker or a broken app flooding you with requests is turned away before it slows everyone else down.
- **Cost:** every request costs money in machines; unlimited requests mean unlimited bills.
- **Business:** paid plans have **quotas**, fixed allowances like "free: 100 calls a minute; pro: 10,000".

One more word matters: a **burst** is many requests arriving close together. Real users are bursty! Opening an app might fire ten requests at once, then nothing for a minute. A good limiter allows normal bursts but stops sustained floods.

How do you actually count? Each counting recipe is called an **algorithm**: a precise step-by-step procedure. There are five well-known ones. Let's meet them, simplest first.`,words:["time window","quota","burst","algorithm"],quiz:{q:"Opening an app sends 10 requests at once, then nothing for a minute. What's this called?",options:["An attack","A quota","A burst"],answer:2,why:"A burst is many requests close together. Real, honest users are bursty, so a good limiter should allow reasonable bursts."}},{emoji:"🕛",title:"Algorithm 1: the fixed window counter",explain:{what:"A fixed window counter counts each client's requests per calendar minute (or other window) and rejects once the count passes the limit.",how:"Each request adds 1 to the counter for the current minute; when the minute changes, a new counter starts at zero.",why:"It's cheap, but because the count resets at each boundary, a client can send a full limit just before and just after, doubling the rate."},body:`**The recipe:** keep a **counter** (a running count) per client per calendar minute. Name each counter by client and minute, for example \`alice:12:00\`.

Step by step:
1. A request arrives at 12:00:17 from Alice. Find counter \`alice:12:00\` (start at 0 if new).
2. Add 1.
3. If the count is now over 100, reject. Otherwise allow.
4. When the clock reaches 12:01, a fresh counter \`alice:12:01\` starts at 0.

**The good:** very cheap. One number per client, one addition per request.

**The bad:** the bakery's midnight problem. Watch:

| Time | Window | Counter after | Allowed? |
|---|---|---|---|
| 12:00:59 | 12:00 | 100 (sent 100 in that second) | all 100 allowed ✅ |
| 12:01:00 | 12:01 | 100 (sent 100 more) | all 100 allowed ✅ |

**200 requests in about one second**, while the rule promised 100 per minute. 😬 Bursts right at a window boundary can **double** the intended rate, because the counter "forgets" everything the moment the minute ticks over.

\`\`\`text
           window 12:00                  window 12:01
 |------------------------------|------------------------------|
                            100 ↑↑ 100
                    (12:00:59)  (12:01:00)
               200 requests within ~1 second
\`\`\`

So fixed windows are fine when a brief double burst is harmless, but not when it matters.`,words:["fixed window","counter"],quiz:{q:"Limit: 60 per minute, fixed windows. What's the most a client can squeeze into two seconds around a boundary?",options:["60","120","61"],answer:1,why:"60 at 12:00:59 fills the 12:00 window; at 12:01:00 a new window starts at zero and allows 60 more. 120 in about two seconds."}},{emoji:"📜",title:"Algorithm 2: the sliding window log",explain:{what:"A sliding window log stores the timestamp of every recent request and counts how many fall in the last window.",how:"On each request, delete timestamps older than the window, count the rest, and allow (and record) the request if the count is under the limit.",why:"The window moves with the clock, so there's no boundary loophole, but memory grows with traffic: one timestamp per request per client."},body:`**The recipe:** instead of one number, keep a **log**: the **timestamp** (exact time) of every recent request. For each new request:

1. Delete every timestamp older than 60 seconds.
2. Count what's left.
3. If under 100, allow and add this request's timestamp. Otherwise reject.

The window **slides** with the clock: it's always "the last 60 seconds before now", not "this calendar minute". So there's no boundary to exploit. ✅

Small trace, limit **3 per 10 seconds**:

| Request at | Log after deleting entries older than 10 s | Count | Allowed? | Log after |
|---|---|---|---|---|
| 0 s | [] | 0 | yes | [0] |
| 2 s | [0] | 1 | yes | [0, 2] |
| 4 s | [0, 2] | 2 | yes | [0, 2, 4] |
| 9 s | [0, 2, 4] | 3 | **no** | [0, 2, 4] |
| 11 s | [2, 4] (0 is too old) | 2 | yes | [2, 4, 11] |

**Exact**, with no boundary trick. In Redis (a fast in-memory store, coming up soon) this is usually kept in a sorted set: a collection kept in time order, so old entries are easy to delete.

**The cost: memory.** Every allowed request leaves a timestamp behind. A client at the limit stores 100 timestamps. A million busy clients store a **hundred million** timestamps. 🐘 That's a lot of memory just to count.

So: perfectly accurate, but memory-hungry. Can we get most of the accuracy for a fraction of the memory?`,words:["sliding window log","timestamp","memory"],quiz:{q:"Why does the sliding window log need so much memory?",options:["It stores a timestamp for every recent request of every client","It stores every request's full contents","It keeps a copy of the whole website"],answer:0,why:"Each allowed request adds a timestamp, kept until it's older than the window. At 100 per client and a million clients, that's 100 million timestamps."}},{emoji:"⚖️",title:"Algorithm 3: the sliding window counter",explain:{what:"A sliding window counter estimates the requests in the last minute from just two counts: this minute's and last minute's.",how:"Estimate = current count + previous count × the fraction of the previous minute still inside the last 60 seconds. Allow if the estimate is under the limit.",why:"It uses constant memory (two numbers per client) and removes most of the boundary burst, at the cost of being slightly approximate."},body:`**The recipe:** keep just **two numbers** per client: last minute's count and this minute's count. Then **estimate** how many requests fell in the last 60 seconds:

\`\`\`text
estimate = current_count + previous_count * (1 - fraction_of_current_minute_elapsed)
\`\`\`

The idea: the last 60 seconds overlap part of the previous minute. If we're 25 percent into this minute, the last 60 seconds include the final 75 percent of the previous minute, so count 75 percent of its requests.

\`\`\`text
   previous minute (80 requests)      current minute (30 so far)
 |=============================|=========.........................|
           |<------ last 60 seconds ------->|
           75% of previous           25% of current
\`\`\`

**Worked example:** previous minute 80 requests, current minute 30, and we're 25 percent (15 seconds) into the current minute.

| Step | Sum | Result |
|---|---|---|
| overlap of previous minute | 1 − 0.25 | 0.75 |
| weighted previous | 80 × 0.75 | 60 |
| estimate | 30 + 60 | **90** |
| decision | 90 < 100 | **allow** ✅ |

**The catch:** it's **approximate**. It assumes last minute's 80 requests were spread evenly. If all 80 came in the first second, the estimate is slightly off.

**The good:** **constant memory** (two numbers per client, however busy they are), and it smooths out the boundary spike. Remember the fixed-window trick at 12:01:00? Here, with 100 sent at 12:00:59, the estimate at 12:01:00 is 0 + 100 × 1.0 = 100: already full, so the second batch is rejected. 🎉

A good default when you want a smooth limit.`,words:["sliding window counter","constant memory"],quiz:{q:"Previous minute: 40 requests. Current minute: 50 so far. We're halfway through the current minute. Limit 100. What's the estimate?",options:["90","50","70"],answer:2,why:"The last 60 seconds include half of the previous minute: 40 × 0.5 = 20. Estimate = 50 + 20 = 70, so allow."}},{emoji:"🪣",title:"Algorithm 4: the token bucket",explain:{what:"A token bucket holds up to B tokens, refilled at R per second; each request spends one token and an empty bucket means reject.",how:"Tokens drip in at rate R up to the capacity B. Each request takes one token if there is one; otherwise it's rejected.",why:"A full bucket lets a quiet client burst up to B requests, while the refill rate caps the long-run average at R, which matches how real users behave."},body:`Now the star of the show. ⭐

Picture a bucket that holds at most **B** tokens. A **token** here is just a permission slip: one token lets one request through. 🎟️

The rules:
1. The bucket is topped up at **R** tokens per second (the **refill rate**).
2. Every request must take **one** token.
3. If the bucket is **empty**, the request is **rejected**.
4. The bucket can never hold more than **B** (its **capacity**). Extra tokens spill over and are lost.

These rules give **two behaviours at once**:
- **Bursts are allowed.** A client who's been quiet has a full bucket, so it can fire up to **B** requests instantly.
- **The long-run rate is capped.** Over time it can never exceed **R** per second, because that's how fast tokens arrive.

Example: **B = 10, R = 1 per second**.

| Situation | What happens |
|---|---|
| app opens and fires 10 requests at once | all 10 allowed (bucket was full) ✅ |
| fires an 11th straight away | rejected (bucket empty) ❌ |
| waits 5 seconds | 5 tokens dripped back in |
| sends 1 request per second forever | always allowed (1 in, 1 out) ✅ |
| attempts 5 per second forever | only about 1 per second gets through |

Why lead with this in an interview? Because **real users are bursty**, and the token bucket welcomes honest bursts while still stopping floods. That's why most big cloud companies describe their own limits this way.`,words:["token bucket","token","refill rate","capacity"],quiz:{q:"A token bucket has B = 5 and R = 2 per second. A quiet client suddenly sends 8 requests at once. How many are allowed?",options:["5","8","2"],answer:0,why:"A quiet client has a full bucket of 5 tokens, so the first 5 are allowed and the other 3 are rejected. The refill of 2 per second only helps later."}},{emoji:"💤",title:"Lazy refill: no dripping tap needed",explain:{what:"Lazy refill means working out how many tokens a client has only when a request arrives, instead of running a timer.",how:"Store tokens and last refill time per client. On a request, add elapsed seconds × R, cap at B, update the time, then take a token if at least one is there.",why:"It gives the same answer as continuous dripping without a timer per client, so a million idle clients cost nothing until they act."},body:`How do tokens actually "drip in"? You might imagine a timer for every client, adding a token every second. With a million clients, that's a million timers ticking forever, mostly for people who aren't even using the service. 🙅

Instead, store just **two values per client**:
- \`tokens\`: how many tokens were in the bucket last time we looked,
- \`last_refill_time\`: when we last looked.

And only do the maths **when a request arrives**. This is called a **lazy** refill: do the work only when it's actually needed.

> **tokens gained = seconds since last refill × R, capped at B**

Step by step, for each request:
1. \`elapsed = now − last_refill_time\`.
2. \`tokens = smaller of (B, tokens + elapsed × R)\`.
3. \`last_refill_time = now\`.
4. If \`tokens\` is at least 1: take one and allow. Otherwise reject.

**Example:** B = 10, R = 2 per second. Last time we looked (at 12:00:00) Alice had 3 tokens. A request arrives at 12:00:02.5.

| Step | Sum | Result |
|---|---|---|
| elapsed | 2.5 − 0 | 2.5 seconds |
| gained | 2.5 × 2 | 5 tokens |
| new total | smaller of (10, 3 + 5) | 8 |
| take one | 8 − 1 | **7 left, allowed** ✅ |

The answer is exactly what a dripping tap would have produced, but we only did a few sums, once, at the moment it mattered. 🧠 Idle clients cost nothing at all.`,words:["lazy"],quiz:{q:"B = 4, R = 1 per second. A client had 0 tokens at time 10 s. A request arrives at 16 s. How many tokens are left after it's allowed?",options:["5","3","6"],answer:1,why:"Elapsed is 6 seconds, so 6 tokens would be gained, but the cap is 4. Take one: 4 − 1 = 3 left."}},{emoji:"🐍",title:"The token bucket in code",explain:{what:"A Python class that implements a token bucket with lazy refill: allow() returns True to let a request through and False to reject it.",how:"On each call it adds elapsed time × rate tokens, capped at capacity with min, records the time, then spends one token if at least one is available.",why:"Seeing the whole algorithm in a dozen lines shows it needs only two stored values per client and a few sums per request."},body:"Here it is in **Python** (a programming language that reads almost like English). It uses a **class**: a blueprint for making things that bundle data with their own **methods** (functions that belong to them). Each bucket made from the blueprint is an **object** with its own tokens.\n\n```python\nimport time\n\nclass TokenBucket:\n    def __init__(self, capacity, refill_per_sec):\n        self.capacity = capacity\n        self.rate = refill_per_sec\n        self.tokens = capacity\n        self.last = time.monotonic()\n\n    def allow(self, now=None):\n        now = time.monotonic() if now is None else now\n        elapsed = now - self.last\n        self.tokens = min(self.capacity, self.tokens + elapsed * self.rate)\n        self.last = now\n        if self.tokens >= 1:\n            self.tokens -= 1\n            return True\n        return False\n```\n\nLine by line:\n- `import time` loads Python's clock tools.\n- `class TokenBucket:` starts the blueprint.\n- `def __init__(...)` (`def` starts a function) is the special set-up method that runs when a new bucket is made. **`self`** means \"this particular bucket\". It stores capacity B and rate R, starts the bucket **full**, and records the time. `time.monotonic()` is a clock that only ever moves forward, so nothing breaks if someone adjusts the computer's clock.\n- `def allow(self, now=None):` is the check. `now` is optional; **`None`** means \"nothing given\", in which case it reads the clock. Passing our own times lets us trace it by hand.\n- `elapsed = now - self.last`: seconds since the last update.\n- The `min(...)` line is the lazy refill: add `elapsed * rate` tokens, but `min` picks the smaller of the two values, so it never goes above capacity.\n- `self.last = now`: the bucket is now up to date.\n- `if self.tokens >= 1:` at least one whole token? Then `-=` subtracts one, and `return True` (allowed). Otherwise `return False` (rejected). **`True`** and **`False`** are Python's yes and no.\n\nTokens can be fractions like 0.3. That's fine: they just can't be spent until they reach 1.",words:["Python","class","function","method","object","import","def","__init__","self","None","min","-=","return","True"],quiz:{q:"What does the `min(self.capacity, ...)` line make sure of?",options:["That tokens never go below zero","That the bucket never holds more than its capacity","That requests are always allowed"],answer:1,why:"min picks the smaller value, so however long the client waited, the bucket tops out at capacity. Being quiet earns at most one full bucket."}},{emoji:"🧭",title:"Hand trace: B = 3, R = 1",explain:{what:"A step-by-step run of a token bucket with capacity 3 and refill 1 per second.",how:"For each request, add elapsed seconds × 1 token, cap at 3, then spend one token if at least one is there.",why:"It shows both behaviours in action: the burst of 3 at the start, the rejection when empty, and the cap that stops a long pause earning unlimited credit."},body:`Let's run the bucket with **capacity 3** and **1 token per second**, starting full at time 0.

| Request at | Elapsed | Tokens after refill | Allowed? | Tokens after |
|---|---|---|---|---|
| 0.0 s | 0.0 | 3.0 | yes | 2.0 |
| 0.1 s | 0.1 | 2.0 + 0.1 = 2.1 | yes | 1.1 |
| 0.2 s | 0.1 | 1.1 + 0.1 = 1.2 | yes | 0.2 |
| 0.3 s | 0.1 | 0.2 + 0.1 = 0.3 | **no** (under 1) | 0.3 |
| 1.5 s | 1.2 | 0.3 + 1.2 = 1.5 | yes | 0.5 |
| 5.0 s | 3.5 | 0.5 + 3.5 = 4.0, **capped to 3.0** | yes | 2.0 |

What happened:
- The first three requests are a **burst**, all allowed because the bucket was full. 🚀
- The fourth is rejected: only 0.3 of a token.
- By 1.5 s enough has dripped back for one more.
- At 5.0 s the long pause would have given 4 tokens, but the **cap** keeps it at 3. Being quiet earns at most a burst of B, never unlimited credit.

The same run in code, using the class from the last bite:

\`\`\`python
bucket = TokenBucket(capacity=3, refill_per_sec=1)
bucket.last = 0.0          # pretend the clock started at 0
for t in [0.0, 0.1, 0.2, 0.3, 1.5, 5.0]:
    print(t, bucket.allow(now=t))
\`\`\`

It prints \`True\` for 0.0, 0.1, 0.2, then \`False\` for 0.3, then \`True\` for 1.5 and 5.0, matching the table. (\`for t in [...]\` is a **for loop**: it runs the indented line once for each time in the list; \`print\` shows the result.)`,words:["for loop","print"],quiz:{q:"Same bucket (B = 3, R = 1). After the 5.0 s request leaves 2.0 tokens, three more requests arrive at 5.0 s. What happens?",options:["All three allowed","Two allowed, the third rejected","All three rejected"],answer:1,why:"2.0 tokens means two requests can each take one, leaving 0. The third finds less than 1 token and is rejected."}},{emoji:"🚰",title:"Algorithm 5: the leaky bucket, and choosing",explain:{what:"A leaky bucket queues requests and lets them out at a constant rate, rejecting new ones when the queue is full.",how:"Requests wait in a fixed-size queue that drains at a steady rate; anything arriving to a full queue is rejected.",why:"It produces perfectly smooth output but adds waiting time, so it suits protecting a fragile downstream system more than answering public API calls quickly."},body:`**The leaky bucket** flips the idea round. Requests join a fixed-size **queue** (a waiting line) and are let out at a **constant** rate, like water leaking from a hole in a bucket. 💧 If the queue is full, new requests are rejected.

\`\`\`text
requests in -->  [ r7 r6 r5 r4 ]  --> out at exactly 2 per second
                 (queue, max 4)
       r8 arrives, queue full --> rejected
\`\`\`

**The good:** the output is perfectly smooth. Whatever arrives, exactly 2 per second come out.

**The bad:** requests **wait** in the queue, adding **latency** (the time one request takes from asking to answer). It suits feeding traffic to a fragile system that can only cope with a steady trickle, more than guarding a public API where people want quick yes-or-no answers.

**All five side by side:**

| Algorithm | Memory per client | Bursts | Accuracy | Best for |
|---|---|---|---|---|
| fixed window | one number | double burst at boundaries ⚠️ | rough | when a boundary spike doesn't matter |
| sliding window log | one timestamp per request 🐘 | handled | exact | small numbers of clients |
| sliding window counter | two numbers | smoothed | approximate | a smooth limit, constant memory |
| **token bucket** | two numbers | **allows up to B** | exact for its rules | **bursty API traffic: lead with this** |
| leaky bucket | a queue | smoothed into a steady flow | exact | shaping traffic to a fragile system |`,words:["leaky bucket","queue","latency"],quiz:{q:"Which algorithm adds waiting time to requests instead of answering yes or no immediately?",options:["Token bucket","Fixed window","Leaky bucket"],answer:2,why:"The leaky bucket holds requests in a queue and releases them at a steady rate, so they wait. The others decide instantly."}},{emoji:"🗣️",title:"The design, step 1: requirements",explain:{what:"The agreed needs: limit each client per endpoint per window, reject cleanly, change rules without a deploy; be fast, shared across servers and highly available.",how:"List what it does (functional) and how well (non-functional), then ask whether a little over-admission is acceptable during failures.",why:"The requirement that limits are shared across servers drives the whole design, and the over-admission answer decides how strict the later fixes need to be."},body:`Now the interview. First, agree what we're building.

**Functional requirements** (what it does):
- Limit each client, identified by API key, user id or IP address, to N requests per time window per endpoint. Example: 100 per minute on \`/search\`.
- Reject the excess with a clear error.
- Rules can change **without redeploying code**. To **deploy** is to release a new version of the software onto the servers; product teams shouldn't need engineers to do that just to change a number.

**Non-functional requirements** (how well):
- **Fast:** the check must add well under a **millisecond** (a thousandth of a second), because it runs on every single request.
- **Shared:** it must work **across all servers**. A client must get N requests in total, not N per server. (Remember the four tills!) 🏪🏪🏪🏪
- **Highly available:** the limiter shouldn't become the thing that breaks.

And one question worth asking out loud:

> *"Is slight **over-admission** acceptable during failures?"*

**Over-admission** means letting through a few more requests than the limit, say 101 instead of 100. Usually the interviewer says yes: an occasional extra request harms nobody, and allowing it lets you keep the design simple and fast. You'll use that answer twice later on. 📌`,words:["functional requirements","deploy","non-functional requirements","millisecond","over-admission"],quiz:{q:"A client is limited to 100 per minute, and the service runs on 10 servers. How many requests per minute should the client get in total?",options:["100","1,000","10"],answer:0,why:"The limit applies to the client, not to each server. If each server counted separately, the client could get 10 × 100 = 1,000, the four-tills loophole."}},{emoji:"🧮",title:"Step 2: estimate",explain:{what:"Rough sizing: 1 million clients × about 100 bytes is 100 MB of state, and 10,000 checks per second.",how:"Multiply clients by bytes per client for memory; compare requests per second with what one Redis server handles (about 100,000 operations per second).",why:"The numbers show one Redis primary plus a replica is enough, so you don't over-build, and you know sharding is the next step if traffic grows."},body:`Suppose **10,000 requests per second** and **1 million different clients**.

**Memory.** What does the limiter store per client? A name (key) plus two small numbers (tokens and last refill time). Call it about **100 bytes** (a byte holds about one letter).

| Step | Sum | Result |
|---|---|---|
| total | 1,000,000 clients × 100 bytes | 100,000,000 bytes |
| in megabytes | 100,000,000 ÷ 1,000,000 | **100 MB** |

100 **MB** (megabytes, millions of bytes) is tiny. It fits easily in the memory of one machine. 🪶

**Operations.** Every request needs one check against the shared store: **10,000 operations per second**.

Where will we keep this shared state? In **Redis**: a very fast program that keeps data in memory and is shared over the network by all servers. It's often used as a **cache** (a fast store of popular data) or, as here, for counters.

| Compare | Number |
|---|---|
| operations we need | 10,000 per second |
| one Redis server handles roughly | 100,000 per second |
| headroom | about 10 × |

**Conclusion:** one Redis **primary** (the main copy) with a **replica** (a copy on another machine, ready to take over if the primary dies) is plenty. If traffic grows a lot, we can **shard** later: split clients across several Redis servers, each holding one slice.

Estimates like this stop you over-building: no need for a giant cluster to count requests. ✅`,words:["byte","MB","Redis","cache","primary","replica","shard"],quiz:{q:"5 million clients, 100 bytes each. How much memory?",options:["5 MB","500 MB","50 GB"],answer:1,why:"5,000,000 × 100 = 500,000,000 bytes = 500 MB. Still small enough for one machine's memory."}},{emoji:"🚫",title:"Step 3: the response contract: 429 and headers",explain:{what:"The response contract: rejected requests get HTTP 429 Too Many Requests with a Retry-After header; allowed ones carry rate-limit headers showing the limit and what remains.",how:"The limiter attaches headers like X-RateLimit-Remaining to normal responses and, when rejecting, returns 429 with Retry-After set to the seconds until a retry can succeed.",why:"Clients that know when to come back stop hammering the service; without them they retry immediately and make the overload worse."},body:`The limiter is mostly invisible, but it must tell clients clearly when they've hit the limit.

Requests and responses on the web follow **HTTP**, a fixed set of rules for how they're written. Every response carries a **status code**, a three-digit number saying what happened (200 means OK, 404 means not found). And a response can carry **headers**: small labelled notes attached to it.

The status code for "slow down" is **429 Too Many Requests**. 🛑

\`\`\`text
Allowed:   normal response, plus headers
           X-RateLimit-Limit: 100   X-RateLimit-Remaining: 37   X-RateLimit-Reset: 1735689600
Rejected:  429 Too Many Requests
           Retry-After: 12          (seconds until a retry can succeed)
\`\`\`

What each header means:

| Header | Meaning |
|---|---|
| X-RateLimit-Limit | your limit: 100 |
| X-RateLimit-Remaining | how many you have left in this window: 37 |
| X-RateLimit-Reset | when the window resets (a time written as seconds since 1970) |
| **Retry-After** | on a 429: wait this many seconds before trying again |

**Why bother?** Because without them, a rejected client doesn't know what happened. It just **retries** (sends it again) immediately, again and again, making the flood worse. 🌊 With \`Retry-After: 12\`, a well-behaved client waits 12 seconds and then succeeds. With \`Remaining: 37\`, it can slow itself down **before** hitting the wall.

Clear rejections turn a fight into cooperation.`,words:["HTTP","status code","header","429","Retry-After","retry"],quiz:{q:"A client gets `429` with `Retry-After: 30`. What should it do?",options:["Retry immediately, again and again","Give up forever","Wait 30 seconds, then try again"],answer:2,why:"429 means too many requests; Retry-After says how long until a retry can succeed. Waiting avoids wasting requests and helps the service recover."}},{emoji:"🚪",title:"Step 4: where the limiter sits",explain:{what:"The limiter lives in the API gateway (or middleware) at the front door, with each client's state shared in Redis.",how:"The load balancer spreads requests across gateways; each gateway checks the client's bucket in Redis, forwards allowed requests and answers the rest with 429.",why:"Rejecting at the door protects the app servers, and sharing state in Redis stops a client getting the limit once per gateway."},body:`Put the limiter at the **front door**, so rejected requests never reach the expensive servers.

- An **API gateway** is a front-door server every request passes through before reaching the real application servers. It handles shared chores like checking API keys and limiting rates. The bouncer at the club door. 🕴️
- Alternatively, **middleware**: code that runs on every request inside each server, before the main work. Same idea, one layer in.

\`\`\`text
[Clients] --> [Load balancer] --> [API gateway + limiter] --allowed--> [App servers] --> [Database]
                                          |      \\
                                          |       --rejected--> 429 + Retry-After
                                          v
                                  [Redis: per-client buckets]
                                          ^
                                  [Rules config store] (cached in gateway, short TTL)
\`\`\`

Reading left to right: a **load balancer** (a traffic cop that hands each request to one of several identical servers) spreads requests across gateways. Each gateway asks Redis "may Alice make this request?" Allowed requests go on to the app servers and the **database** (the program storing data permanently). Rejected ones get a 429 at the door.

**Why Redis, not each gateway's own memory?** Because of the four tills. If each of 10 gateways counted separately, a client spread across them by the load balancer would get:

> 10 gateways × 100 = **1,000 requests a minute**, not 100. 😱

The state must be **shared**, so every gateway sees one count per client, and **fast**, because it's checked on every request. A shared in-memory store is exactly that.`,words:["API gateway","middleware","load balancer","database"],quiz:{q:"Each of 5 gateways counts in its own memory with a limit of 50 per minute. Requests are spread evenly. How many can a client really make per minute?",options:["50","250","10"],answer:1,why:"Each gateway allows 50 on its own: 5 × 50 = 250. Sharing the count in Redis brings it back to 50."}},{emoji:"🗃️",title:"Step 5: the data model",explain:{what:"One Redis key per client and rule holds tokens and last refill time, with an expiry; the rules live in a config store that gateways cache with a short TTL.",how:"The gateway builds a key like rl:alice:/search, reads and updates its two values, and Redis deletes idle keys automatically. Rules are re-fetched every minute.",why:"Expiry keeps memory small without losing anything, and cached rules mean limits can change within a minute without a deploy."},body:`What exactly is stored?

**Per client and rule, one Redis key.** Redis stores data under a **key**: a name you look it up by, like a label on a drawer. 🗄️ For example:

\`\`\`text
key:    rl:alice:/search
value:  tokens = 7.0,  last_refill_time = 12:00:02.5
expiry: 10 minutes after last use
\`\`\`

- \`rl\` means "rate limit", \`alice\` is the client, \`/search\` is the endpoint. One drawer per client per rule.
- The two values are exactly what the lazy token bucket needs.
- An **expiry**: Redis deletes the key automatically after a set time unused. So clients who stop visiting vanish on their own, and memory stays small. An idle client's bucket would be full anyway, so deleting it loses nothing: a fresh full bucket is created next time.

**The rules themselves** live in a small **config store** (config is short for configuration: settings that control how software behaves without changing its code):

| endpoint | plan | limit | window |
|---|---|---|---|
| /search | free | 100 | 1 minute |
| /search | pro | 10,000 | 1 minute |
| /upload | free | 10 | 1 hour |

Each gateway keeps a copy of the rules, refreshed every minute. That refresh time is the **TTL** (time to live): how long a copy is trusted before it's fetched again. So when a product team changes a limit, it takes effect within a minute, **without a deploy**. ✅

Limiting by IP **and** by user at the same time? Two rules, two keys. Reject if **either** bucket is empty.`,words:["key","expiry","config store","TTL"],quiz:{q:"How would you limit by IP address AND by user at the same time?",options:["Average the two counts","Only limit by whichever is smaller","Two rules with two keys; reject if either bucket is empty"],answer:2,why:"Each rule gets its own key and bucket. A request must pass both, so it's rejected if either one is exhausted."}},{emoji:"🏁",title:"Deep dive: the race between two servers",explain:{what:"A read-modify-write race: two servers read the same counter, both decide to allow, and both write back, so the limit is exceeded.",how:"Gateway 1 reads 99, gateway 2 reads 99 before gateway 1 writes, both see room, both allow and both write 100.",why:"Whenever several machines read, decide and write shared state as separate steps, another can slip in between. At high traffic this happens constantly."},body:`Here's the subtle problem interviewers dig into. Two gateways handle Alice's requests **at the same instant**, using a simple counter with limit 100:

| Step | Gateway 1 | Gateway 2 | Counter in Redis |
|---|---|---|---|
| 1 | reads 99 | | 99 |
| 2 | | reads 99 | 99 |
| 3 | 99 < 100, allow; writes 100 | | 100 |
| 4 | | 99 < 100, allow; writes 100 | 100 |

**Both allowed.** 101 requests got through, and the counter even says 100! 🤦

What went wrong? Each gateway did three separate steps:
1. **read** the counter,
2. **decide** (modify) in its own memory,
3. **write** the new value back.

The other gateway slipped in between steps 1 and 3. This is called a **read-modify-write race**, a kind of **race condition**: a problem where the result depends on the exact timing of two things happening at once. Like two shoppers both seeing "1 loaf left", both grabbing for it, and the shop recording one sale.

It happens because the counter is **shared state**: data that several servers read and change. Any time several machines read-then-write shared data as separate steps, this can happen.

It's rare per request, but at thousands of requests per second, "rare" happens all the time. ⏱️ How do we stop the other gateway slipping in between?`,words:["read-modify-write race","race condition","shared state"],quiz:{q:"In the trace, why does the counter end at 100 even though 101 requests got through?",options:["Redis lost a write","Both gateways read 99 and both wrote 99 + 1 = 100, so one increase was overwritten","The limit was really 101"],answer:1,why:"Each gateway wrote its own 99 + 1. The second write overwrote the first with the same value, so one request was never counted."}},{emoji:"⚛️",title:"The fix: make it atomic",explain:{what:"Atomic means the check and the update happen as one indivisible step that nothing else can interrupt.",how:"For a fixed window, use Redis INCR (add 1 and return the new value in one step) plus EXPIRE. For a token bucket, run the whole refill-and-take logic as a Lua script, which Redis runs to completion before anything else.",why:"It removes the read-modify-write race, so two simultaneous requests get different counts. A small over-admission can still be accepted, but only as a stated choice."},body:`The fix is to make check-and-update **atomic**: one indivisible step, so nothing can slip in halfway through. ⚛️ (From the Greek for "uncuttable".) Instead of the gateway reading, deciding and writing, **Redis** does the whole thing in one go.

**For a fixed window: \`INCR\` plus \`EXPIRE\`.**
- \`INCR\` is a Redis command that adds 1 to a counter **and returns the new value**, in one step.
- \`EXPIRE\` tells Redis to delete the key when the window ends.
- The gateway then just compares: if \`INCR\` returned 101, reject.

Replay the race:

| Step | Gateway 1 | Gateway 2 | Counter |
|---|---|---|---|
| 1 | INCR → gets **100** | | 100 |
| 2 | | INCR → gets **101** | 101 |
| 3 | 100 ≤ 100, allow | 101 > 100, **reject** ✅ | 101 |

Two simultaneous requests get **100 and 101**, never 100 twice. Redis handles one command at a time, so the two INCRs can't overlap.

**For a token bucket: a Lua script.** The refill-and-take logic has several steps (read tokens, add refill, cap, compare, subtract, save), too many for one command. So you send Redis a small **Lua script**: a little program written in a simple language called **Lua**, which Redis runs **to completion before starting anything else**. The whole calculation becomes atomic. 🧱

**The honest caveat (say it out loud):** a tiny over-admission, like 101 instead of 100 in a rare race or while Redis switches to its replica, is acceptable for most products. Accepting it lets you avoid heavier, slower locking. But say it **explicitly, as a choice**, not as something you forgot.`,words:["atomic","INCR","EXPIRE","Lua script","Lua"],quiz:{q:'Why does `INCR` fix the race when "read, then write" didn\'t?',options:["INCR is faster","INCR adds 1 and returns the new value as one step, so no other request can slip in between","INCR only works on Tuesdays"],answer:1,why:"Atomic means indivisible: Redis does the add-and-return as one action, one request at a time. Two requests get 100 and 101, never both 99."}},{emoji:"🔌",title:"Deep dive: when Redis is down",explain:{what:"Fail open means allowing everything when the limiter's store is down; fail closed means rejecting. It's a trade-off between availability and protection.",how:"Decide by what the limiter protects: abuse prevention usually fails open with an alarm; paid quotas or a fragile backend usually fail closed or fall back to a local limit. Either way, return 429 with Retry-After.",why:"There's no free answer: open loses protection, closed rejects real users. Stating the choice and the reason shows you planned for the limiter itself failing."},body:`The gateway can't reach Redis. No counts. Every request still needs an answer. It must decide: ⚖️

- **Fail open:** allow every request. The product stays **available** (it keeps answering), but there's **no protection** while Redis is down.
- **Fail closed:** reject every request (or most). The servers behind are **protected**, but every legitimate user gets errors.

Neither is always right. **It depends on what the limiter protects.**

| The limiter mainly... | Sensible choice | Why |
|---|---|---|
| stops abuse on a consumer app (a social app, a shop) | **fail open**, plus an **alarm** to wake an engineer | a few minutes without limits beats a total outage |
| enforces **paid quotas** | **fail closed**, or a crude local limit | giving away paid capacity, or breaking billing, is worse than brief errors |
| shields a **fragile backend** (say, a payments system that collapses under unlimited traffic) | **fail closed**, or a crude local limit | overload could cause failed payments |

A middle path: **fall back to a local limit**. Each gateway counts in its own memory for a while: inexact (the four-tills problem returns), but much better than nothing.

And either way, rejected requests get **429 with \`Retry-After\`**, so clients back off instead of hammering.

**How to argue it:** *"This limiter guards paid quotas on a payments API, so I'd fail closed, or fall back to a conservative local limit, and return 429 with Retry-After so clients back off. That trades availability for protection, deliberately. A consumer app guarding against abuse might reasonably fail open instead."*

Interviewers care about **the reasoning and saying it's a conscious trade-off**, more than which side you pick. 🧠`,words:["fail open","availability","fail closed","alarm","backend"],quiz:{q:"A limiter enforces each customer's paid plan on a payments API. Redis goes down. Which argument is strongest?",options:['"Fail open, because availability always wins."',`"Fail closed or use a local limit, return 429 with Retry-After, and say it's a deliberate trade-off of availability for protection."`,`"It won't go down."`],answer:1,why:"Paid quotas and a fragile backend favour protection. Naming the trade-off, the fallback and the 429 with Retry-After shows full reasoning."}},{emoji:"🌍",title:"Bottlenecks and trade-offs",explain:{what:"The design's remaining pressure points: hot keys, multiple regions, and picking the right algorithm.",how:"Shard Redis keys by client id to spread load; give each region its own counters with a share of the global limit; match the algorithm to the traffic.",why:"Each fix trades a little precision for speed or spread, and naming those trade-offs is what interviewers listen for."},body:`**Hot keys.** A **hot key** is one key getting a huge share of the traffic, like one abusive client hammering away. All of its operations land on whichever Redis server holds that key. Fix: **sharding**: split keys by client id, so different clients' keys spread across several Redis servers. One client's state is tiny anyway, so even a hot one is manageable. 🔥

**Multiple regions.** Big services run in several **regions**: groups of **data centres** (buildings full of servers) in different parts of the world. One global Redis would add a cross-ocean trip, about **150 milliseconds**, to every single request. That's way over our "well under a millisecond" budget. 🐢

The usual fix: each region keeps **its own** counters and gets a **share** of the global limit.

| Region | Share of a 1,000-per-minute limit |
|---|---|
| Europe | 400 |
| Americas | 400 |
| Asia | 200 |

Slightly inexact (a client in two regions could use both shares), but much faster. Another trade-off to say out loud.

**Algorithm choice, in one breath:**
- **token bucket** for bursty API traffic (lead with this);
- **sliding window counter** when you want a smooth limit with constant memory;
- avoid plain **fixed windows** when boundary bursts matter.`,words:["hot key","sharding","region","data centre"],quiz:{q:"Why not use one global Redis for clients in every region?",options:["Redis can't store keys from different countries","Each check would add a cross-ocean trip of about 150 ms, far over the time budget","It would use too little memory"],answer:1,why:"The limiter runs on every request and must add well under a millisecond. A 150 ms round trip per request is far too slow, so regions count locally."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Counting in each server's memory.** It works perfectly in a one-server test. Behind a load balancer, the limit multiplies by the number of servers. Fix: share state in Redis.
2. **Read, then write, as two steps.** It feels natural: read the counter, check it, write it back. But that's the race. Fix: \`INCR\` (plus \`EXPIRE\`) or a Lua script, so it's atomic.
3. **Choosing fixed windows without noticing the boundary burst.** Fix: trace 12:00:59 and 12:01:00 to show you know, then pick a sliding window counter or token bucket if it matters.
4. **Running a timer to drip tokens.** A timer per client is wasteful. Fix: compute the refill lazily, only when a request arrives.
5. **Returning a generic error.** Without 429 and \`Retry-After\`, clients retry immediately and make the flood worse. Fix: always send both.
6. **Not deciding fail open or closed.** Silence here suggests you haven't thought about the limiter itself failing. Fix: pick one, give the reason, and call it a trade-off.
7. **Hiding over-admission.** Pretending your design is perfectly exact. Fix: say "a tiny over-admission in rare races is acceptable here" as a deliberate choice.`,quiz:{q:"A limiter passed every test on a laptop but lets clients through at 8 times the limit in production. Most likely cause?",options:["Each of 8 servers counts in its own memory","The token bucket is too small","Redis is too fast"],answer:0,why:"With separate counts per server, a client spread across 8 servers gets 8 times the limit. Sharing state in Redis fixes it."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**A strong order of play:**
1. **Lead with the token bucket.** Explain B and R, bursts up to B and the long-run cap at R, and sketch the per-client data: tokens and last refill time in Redis, refilled lazily.
2. **Show breadth:** name the fixed-window boundary problem and the sliding-window fix.
3. **Spend the deep dive** on atomicity across servers (\`INCR\` + \`EXPIRE\` or a Lua script) and on Redis failing (open versus closed).
4. **Finish with 429** and its headers.

**Sample lines:**
> *"A token bucket with capacity B refilled at R per second lets a quiet client burst up to B but caps the long-run rate at R."*
> *"Two gateways reading 99 and both allowing is a read-modify-write race; I'd make it atomic in Redis with INCR or a Lua script. A rare 101 is acceptable, and I'm saying so explicitly."*

**Follow-ups to expect:**

| They ask | You answer |
|---|---|
| "Limit by IP and by user at the same time?" | two rules, two keys; reject if either is exhausted |
| "Change limits without a deploy?" | rules in a config store, cached in gateways with a short TTL |
| "Multiple data centres?" | per-region counters, each with a share of the global limit |
| "Redis is down?" | fail open or closed depending on what it protects; 429 with Retry-After either way |
| "Why not count in each server?" | limits would multiply by the number of servers |`,quiz:{q:'An interviewer asks "how do limits change without a deploy?" Best answer?',options:["Rules live in a config store that gateways cache with a short TTL","Engineers edit the code each time","Limits can never change"],answer:0,why:"Keeping rules as data in a config store, re-fetched every minute or so, lets product teams change limits quickly with no new release."}},{emoji:"🏁",title:"Recap: you're the bouncer now",body:`Look what you can do:

- 🕴️ A **rate limiter** caps each client's requests per window and rejects the excess with **429 and \`Retry-After\`**.
- 🕛 **Fixed windows** allow double bursts at boundaries; 📜 **sliding logs** are exact but memory-hungry; ⚖️ **sliding counters** approximate with constant memory.
- 🪣 **Token bucket:** capacity B, refill R per second; **bursts up to B, long-run rate R**. Store **tokens and last refill time** per client and **refill lazily** on each request. Lead with it.
- 🚰 **Leaky bucket** smooths output but adds waiting time.
- 🚪 Put the limiter in the **API gateway**; keep state in **Redis** so all servers share one view (1 million clients ≈ 100 MB).
- 🏁 Two servers reading then writing a shared counter can both allow the 101st request: a **read-modify-write race**.
- ⚛️ Make check-and-update **atomic** with **\`INCR\` + \`EXPIRE\`** or a **Lua script**; say explicitly if a tiny over-admission is acceptable.
- 🔌 If Redis is down: **fail open** (available, unprotected) or **fail closed** (protected, rejects real users). Choose by what it protects (abuse versus paid quotas) and call it a conscious trade-off.

Next up: the **✅ Check** step. You'll explain three of these out loud. You've got this! 🎉`,quiz:{q:"Last one! Why does a token bucket allow bursts but still cap the average?",options:["A full bucket lets B requests through at once, but tokens only arrive at R per second","It ignores bursts entirely","It resets every minute like a fixed window"],answer:0,why:"Saved-up tokens (up to B) allow a burst; after that, requests can only go as fast as tokens arrive, R per second."}}],glossary:[{term:"rate limiter",meaning:"A gatekeeper that counts each client's requests and rejects the ones over a set limit."},{term:"server",meaning:"A computer, or the program on it, that receives requests and answers them."},{term:"request",meaning:'A message sent to a server asking it to do something, like "search for trainers".'},{term:"response",meaning:"The answer a server sends back after a request."},{term:"API",meaning:"The list of requests a service accepts and what each returns, like a menu."},{term:"endpoint",meaning:"One item on an API's menu, such as /search, that clients can send requests to."},{term:"client",meaning:"Whoever sends requests: an app, a website or a script."},{term:"script",meaning:"A small program that runs by itself, often sending requests automatically."},{term:"API key",meaning:"A secret code given to each customer of a service and sent with every request, like a membership card."},{term:"IP address",meaning:"The numeric network address a request comes from, like 203.0.113.7. Many people can share one."},{term:"time window",meaning:"The stretch of time requests are counted over, such as one minute."},{term:"quota",meaning:"A fixed allowance of use, such as 100 calls a minute on the free plan."},{term:"burst",meaning:"Many requests arriving close together."},{term:"algorithm",meaning:"A precise, step-by-step recipe for doing a task."},{term:"fixed window",meaning:"A counting approach that resets the count at each calendar boundary, like the start of every minute."},{term:"counter",meaning:"A stored number that goes up by one for each event, like each request."},{term:"sliding window log",meaning:"A counting approach that keeps the time of every recent request and counts those within the last window."},{term:"timestamp",meaning:"A recorded date and time showing exactly when something happened."},{term:"memory",meaning:"The computer's fast working space, where data being used right now is kept."},{term:"sliding window counter",meaning:"A counting approach that estimates the last window's requests from this window's count and a weighted share of the previous one."},{term:"constant memory",meaning:"Using the same small amount of memory however busy things get."},{term:"token bucket",meaning:"A limiter where each request spends a token from a bucket holding up to B tokens, refilled at R per second."},{term:"token",meaning:"In a token bucket: one permission slip that lets one request through."},{term:"refill rate",meaning:"How many tokens are added to the bucket per second (R)."},{term:"capacity",meaning:"The most tokens the bucket can hold (B), and so the biggest burst allowed."},{term:"lazy",meaning:"Doing work only at the moment it's needed, instead of in advance or on a timer."},{term:"Python",meaning:"A programming language (words and rules for instructing a computer) that reads almost like English."},{term:"class",meaning:"A blueprint in code that bundles data with the functions that work on it. Each thing made from it is an object."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back a result."},{term:"method",meaning:"A function that belongs to a class and works on one object's data, like allow()."},{term:"object",meaning:"One thing made from a class blueprint, with its own data. Each TokenBucket object has its own tokens."},{term:"import",meaning:"The Python word that loads a ready-made toolbox of code, like import time."},{term:"def",meaning:"The Python word that starts creating a function or method: def name(inputs):"},{term:"__init__",meaning:"The special set-up method Python runs automatically when a new object is made from a class."},{term:"self",meaning:`Inside a method, the name for "this particular object", so self.tokens means this bucket's tokens.`},{term:"None",meaning:`Python's value meaning "nothing" or "not given".`},{term:"min",meaning:"A Python tool that gives back the smaller of the values it's given: min(3, 4.0) is 3."},{term:"-=",meaning:'Shorthand for "subtract this from what I have": tokens -= 1 means tokens = tokens - 1.'},{term:"return",meaning:"Inside a function, hands a result back and stops the function."},{term:"True",meaning:"Python's yes value. Its opposite is False."},{term:"for loop",meaning:"Code that repeats the indented lines once for each item in a list, like for t in [0.0, 0.1]:"},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"leaky bucket",meaning:"A limiter that puts requests in a fixed-size waiting line and lets them out at a steady rate."},{term:"queue",meaning:"A waiting line where items are handled in the order they arrived."},{term:"latency",meaning:"How long one request takes, from asking to getting the answer."},{term:"functional requirements",meaning:"What a system does: its features."},{term:"deploy",meaning:"Release a new version of software onto the servers."},{term:"non-functional requirements",meaning:"How well a system must work: speed, reliability, scale."},{term:"millisecond",meaning:"A thousandth of a second, written ms."},{term:"over-admission",meaning:"Letting through slightly more requests than the limit, such as 101 instead of 100."},{term:"byte",meaning:"A tiny unit of data, enough to store about one letter."},{term:"MB",meaning:"Megabyte: about a million bytes."},{term:"Redis",meaning:"A very fast program that keeps data in memory and can be shared over the network by many servers."},{term:"cache",meaning:"A fast store of popular data kept in memory, so you can skip slower lookups."},{term:"primary",meaning:"The main copy of a data store, which accepts changes."},{term:"replica",meaning:"A copy of the data on another machine, ready to take over or share the work."},{term:"shard",meaning:"Split data across several machines so each holds one slice; also the name for one slice."},{term:"HTTP",meaning:"The set of rules browsers, apps and servers use to write requests and responses."},{term:"status code",meaning:"A three-digit number at the start of every HTTP response saying what happened, like 200 (OK)."},{term:"header",meaning:"A small labelled note attached to a request or response, like Retry-After: 12."},{term:"429",meaning:`The HTTP status code meaning "Too Many Requests": you've hit a rate limit.`},{term:"Retry-After",meaning:"A response header telling the client how many seconds to wait before trying again."},{term:"retry",meaning:"Trying a failed or rejected request again."},{term:"API gateway",meaning:"A front-door server every request passes through before the real servers, handling chores like checking keys and rate limits."},{term:"middleware",meaning:"Code that runs on every request inside a server, before the main work."},{term:"load balancer",meaning:"A traffic cop that hands each incoming request to one of several identical servers, sharing the load."},{term:"database",meaning:"A program that stores data permanently and lets you look it up and change it."},{term:"key",meaning:"The name you store and look up a value by, like a label on a drawer: rl:alice:/search."},{term:"expiry",meaning:"A time after which a stored item is deleted automatically."},{term:"config store",meaning:"A small store of settings (configuration) that control how software behaves without changing its code."},{term:"TTL",meaning:"Time to live: how long a stored copy is trusted before it's deleted or fetched again."},{term:"read-modify-write race",meaning:"When two servers both read a value, both change it in their own memory, and both write back, so one change is lost."},{term:"race condition",meaning:"A problem where the result depends on the exact timing of two things happening at once."},{term:"shared state",meaning:"Data that several servers read and change."},{term:"atomic",meaning:"Happening as one indivisible step, so nothing else can slip in halfway through."},{term:"INCR",meaning:"A Redis command that adds 1 to a counter and returns the new value, all in one step."},{term:"EXPIRE",meaning:"A Redis command that sets a key to be deleted automatically after a number of seconds."},{term:"Lua script",meaning:"A small program written in Lua that Redis runs from start to finish before doing anything else, making it atomic."},{term:"Lua",meaning:"A small, simple programming language that Redis can run."},{term:"fail open",meaning:"When the limiter breaks, let every request through: stays available, loses protection."},{term:"availability",meaning:"Whether the service keeps answering requests."},{term:"fail closed",meaning:"When the limiter breaks, reject requests: protects the servers, but turns away real users."},{term:"alarm",meaning:"An automatic alert that tells engineers something is wrong."},{term:"backend",meaning:"The servers and systems behind the scenes that do the real work, like a payments system."},{term:"hot key",meaning:"One key that gets a huge share of all the traffic."},{term:"sharding",meaning:"Splitting data across several machines so each holds one slice."},{term:"region",meaning:"A group of data centres in one part of the world."},{term:"data centre",meaning:"A building full of servers, with power, cooling and fast connections."}]};export{e as default};
