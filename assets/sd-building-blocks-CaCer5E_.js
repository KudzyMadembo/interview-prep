const e={id:"sd-building-blocks",unitId:"system-design-fundamentals",order:2,title:"Building blocks: load balancer, cache, CDN, queue, database",summary:"Almost every system design is assembled from the same handful of building blocks: load balancer, stateless servers, cache, CDN, object storage, queue with workers, and a database that can be replicated or sharded. This lesson explains what each block is for, where it sits on a request's path, and the one new problem it brings. With these you can build a credible design for any prompt, one justified box at a time.",keyPoints:["The skeleton is client -> DNS -> load balancer -> stateless app servers -> database; everything else is added when a requirement demands it.","A load balancer only works well if servers are stateless: session data lives in a shared store so any server can handle any request; replicate the balancer too.","A cache (Redis, Memcached) sits between app servers and the database using cache-aside with a TTL; it suits read-heavy data that may be slightly stale, and its cost is invalidation and the thundering herd.","A CDN keeps static files near users; object storage holds file bytes while the database stores only the key.","A queue plus background workers takes slow work off the request path; the user gets a fast reply and the result arrives a little later.","Replication copies the database to scale reads and survive failure; sharding splits it to scale writes and storage. Scale in the order index, cache, replicate, shard.","Default to a relational database; choose NoSQL only for a stated reason about the access pattern."],body:"",resources:[{title:"System Design Primer (GitHub)",url:"https://github.com/donnemartin/system-design-primer",type:"article",free:!0},{title:"ByteByteGo: System Design 101 (GitHub)",url:"https://github.com/ByteByteGoHq/system-design-101",type:"article",free:!0},{title:"Hello Interview: Key technologies",url:"https://www.hellointerview.com/learn/system-design/in-a-hurry/key-technologies",type:"article",free:!0}],video:{youtubeId:"SqcXvc3ZmRU",title:"System Design Primer ⭐️: How to start with distributed systems?",channel:"Gaurav Sen"},check:[{q:"A product page is read a million times a day and updated twice. Which building block do you reach for first, where does it sit, and what new problem does it create?",rubric:["Choose a cache (Redis or Memcached) between the app servers and the database using cache-aside with a TTL","Justify it by the read-heavy ratio and tolerance for slightly stale data","Name the cost: stale data and the need for invalidation on write","Optionally mention thundering herd when a hot key expires"]},{q:"Explain why a load balancer only works well when the application servers are stateless, and what you would do with session data as a result.",rubric:["Any server must be able to serve any request, so no request can depend on memory on one specific server","Move session data to a shared store such as a database or cache","Stateless servers allow horizontal scaling and simple failover","Note the balancer itself should be replicated to avoid becoming the single point of failure"]},{q:"A user uploads a video and your design makes them wait while a thumbnail is generated. Redesign the flow and explain the trade-off you accepted.",rubric:["Put the slow work on a message queue and let background workers process it","The request path writes a message and returns quickly to the user","Accept eventual completion: the thumbnail appears a little later and the UI must handle the pending state","Store the video bytes in object storage, not the database, with only the key in the database"]}],bites:[{emoji:"☕",title:"The one-person café that couldn't cope",body:`Picture a tiny café run by **one person**. They take orders, cook, wash up and answer the phone. With ten customers a day, lovely. ☕

With a thousand customers? The line goes out the door, food goes cold, and if that one person is ill, **the café closes**. 😱

The fix isn't a superhuman worker. It's a set of familiar roles:
- a host who seats people,
- several cooks,
- a counter of ready-made sandwiches,
- a ticket rail so slow orders don't block quick ones,
- and a big storeroom out back.

Software grows the same way. A tiny app is one program on one machine talking to one database. When users pile in, that single machine gets slow and fragile, so engineers add familiar pieces, each solving **one specific problem**. We call these pieces **building blocks**, and there are only about ten of them. The same ones turn up in nearly every system design interview.

In this lesson you'll learn, for each building block:
1. **what** it does,
2. **where** it sits on a request's journey,
3. **when** to add it,
4. and the **new problem** it brings.

That last one matters most. In an interview, naming a block is worth little. Saying *why* you need it and *what it costs* is worth a lot. 🏆`,words:["building block"],quiz:{q:"In an interview, what earns the most credit when you add a building block?",options:["Saying why you need it and what new problem it brings","Naming as many blocks as possible","Using the most famous product name"],answer:0,why:"Naming a block is worth little. Tying it to a need and naming its cost shows real understanding."}},{emoji:"🍽️",title:"The basic cast: who asks, who answers",explain:{what:"The basic roles in any web system: clients ask, servers answer, the database remembers, and DNS turns names into machine addresses.",how:"The client looks up the address with DNS, sends a request to a server, the server may read or write the database, and a response comes back.",why:"These are the boxes on every design drawing. Using the words precisely makes your drawing easy for an interviewer to follow."},body:`Before the building blocks, meet the regulars. Each gets a café twin. 🍽️

| Term | What it is | In the café |
|---|---|---|
| **Client** | The app or browser the user touches | The diner placing orders |
| **Server** | A program (and its machine) that receives requests and runs code to answer them | A cook |
| **Application server** | A server running *your* app's own code; people often say "app server" | One of your own cooks, as opposed to a delivery driver |
| **Request** | One message asking for something | An order |
| **Response** | The reply to a request | The plate that comes back |
| **Database** | A program that stores data permanently and finds it again | The storeroom plus the record book |
| **DNS** | *Domain name system*: turns a name like \`photos.example.com\` into the numeric address of a machine | The phone book you use to find the café |

Why do we need DNS at all? Computers find each other by numbers, rather like phone numbers, but people remember names. DNS is the lookup step in between. 📖

Every arrow you'll draw in a design is a request going one way and a response coming back.`,words:["client","server","application server","request","response","database","DNS"],quiz:{q:"What does DNS do?",options:["Stores the app's data permanently","Turns a name like photos.example.com into a machine's numeric address","Runs your app's own code"],answer:1,why:"DNS is the phone book: name in, numeric address out. Storing data is the database's job, and running your code is the application server's."}},{emoji:"🦴",title:"The skeleton every design starts from",explain:{what:"The skeleton is the minimal design: client, DNS, load balancer, several app servers, and a database.",how:"Draw it first, naming each box aloud, then add one extra block at a time, each tied to a stated requirement.",why:"It gives you a calm starting point for any question and stops you adding parts you can't justify."},body:`Every web system starts from the same backbone. Learn to draw this from memory and you can open **any** design question. 🦴

\`\`\`text
[Client] --(1) look up name--> [DNS]
[Client] --(2) request--> [Load balancer] --> [App server 1] --+
                                          --> [App server 2] --+--> [Database]
                                          --> [App server 3] --+
\`\`\`

Reading it left to right:
1. The client asks DNS for the address.
2. It sends its request to the **load balancer** (a traffic director; full story two sections from now).
3. The balancer picks one application server.
4. That server reads or writes the database and replies.

We call this the **skeleton**: client, DNS, load balancer, app servers, database. Everything else in this lesson is something you **bolt on when the skeleton creaks**: when a requirement demands it, never just because it sounds clever.

Think of it like a café floor plan: door, host, kitchen, storeroom. You only add a dessert counter when people keep asking for dessert. 🍰

In an interview, draw the skeleton first and **name each box out loud** as you draw it. It shows the interviewer you have a calm, organised starting point.`,words:["skeleton"],quiz:{q:"When should you add an extra block (like a cache) to the skeleton?",options:["Straight away, because more boxes look impressive","Never; the skeleton is always enough","When a requirement demands it and you can say why"],answer:2,why:"Blocks are bolted on when the skeleton creaks, each justified by a requirement. A crowded, unexplained design scores worse than a simple, justified one."}},{emoji:"🧱",title:"One server's two big problems",explain:{what:"One server has a capacity ceiling and is a single point of failure. You can grow vertically (bigger machine) or horizontally (more machines).",how:"Latency measures one request's wait; throughput (QPS) measures how many requests per second. Horizontal scaling raises throughput and removes the single point of failure.",why:"Interviewers expect you to spot single points of failure and to prefer adding machines over hoping for a bigger one."},body:`A single server has two weaknesses. 🧱

**Problem 1: a ceiling.** One machine can only handle so many requests per second. Two words measure speed:
- **Latency**: how long **one** request takes, in **milliseconds** (thousandths of a second). How long one diner waits.
- **Throughput**: how many requests are handled per second, often written as **QPS (queries per second)**. Plates out of the kitchen per minute.

**Problem 2: if it dies, everything dies.** A part whose failure stops the whole product is called a **single point of failure**. The café's only oven. 🔥

Two ways to grow:

| | What you do | Café version | Catch |
|---|---|---|---|
| **Vertical scaling** | Buy a bigger machine | Hope one cook gets faster | There's always a biggest machine, and it's *still* one machine that can die |
| **Horizontal scaling** | Add more identical machines | Hire more cooks | Something must share the work out |

Horizontal scaling fixes *both* problems: more machines means a higher ceiling, and if one dies the others carry on. That "something must share the work out" is exactly the next building block. 👇`,words:["latency","millisecond","throughput","QPS (queries per second)","single point of failure","vertical scaling","horizontal scaling"],quiz:{q:"Why is buying one bigger machine (vertical scaling) not a full answer?",options:["Bigger machines are always slower","There is a biggest machine, and it is still a single point of failure","It needs a load balancer"],answer:1,why:"Vertical scaling hits a ceiling and keeps the single point of failure. Horizontal scaling avoids both."}},{emoji:"⚖️",title:"The load balancer: the café's host",explain:{what:"A load balancer sits in front of several identical servers and spreads requests across them.",how:"It picks a server per request by round robin, least connections or hashing, and uses health checks to skip servers that don't reply.",why:"It lets you scale horizontally and survive a server dying, which one server alone can't do."},body:`Once you run several identical app servers, you need someone at the door deciding which cook gets each order. That's the **load balancer**. ⚖️ It's the café host who seats each party with the least busy waiter.

For every request, the balancer picks a server using a simple rule:
- **Round robin**: take turns. Server 1, 2, 3, 1, 2, 3...
- **Least connections**: send it to whichever server is least busy right now.
- **Hashing**: turn something about the client (say, its address) into a number, and use that number to choose, so the same client tends to reach the same server.

It also runs **health checks**: every few seconds it pings each server ("you alive?"). Any server that doesn't reply gets skipped until it recovers. 🩺

\`\`\`text
[Client] --> [Load balancer] --> [App 1]  ✅ healthy
                             --> [App 2]  ❌ no reply, skipped
                             --> [App 3]  ✅ healthy
\`\`\`

So the load balancer gives you two gifts: **more capacity** (requests spread across many servers) and **survival** (a dead server just stops getting traffic).

But there's a catch hiding here, and it's one interviewers love to ask about. Next section. 🕵️`,words:["load balancer","round robin","least connections","hashing","health check"],quiz:{q:"What does a health check do?",options:["Pings each server every few seconds and skips any that don't reply","Checks the user's password","Makes each server run faster"],answer:0,why:"Health checks let the balancer notice a dead server and stop sending it requests."}},{emoji:"😱",title:"Alice keeps getting logged out",explain:{what:"Load balancing needs stateless servers: no request may depend on memory held by one particular server.",how:"If session data lives in one server's memory, the next request may land on a different server that knows nothing. Stateless servers keep no per-user memory between requests.",why:"This is the classic follow-up question about load balancers, and the reason sessions must move somewhere shared."},body:`Here's the catch. 🕵️

Alice logs in. Her request lands on **server 1**, which keeps a note in its *own* memory: "this is Alice, she's logged in, her basket has two books". That note is **session data**: what a server must remember about a logged-in user between requests.

Alice clicks "checkout". The load balancer, doing its job, sends this request to **server 2**. Server 2 has never heard of Alice. 🤷 She's logged out and her basket looks empty.

\`\`\`text
Request 1 --> [Server 1]  memory: "Alice, 2 books"
Request 2 --> [Server 2]  memory: (nothing)  --> "Please log in"
\`\`\`

The rule that fixes it: load balancing only works well when **any server can serve any request**. So no request may depend on memory inside one particular server.

A server that keeps nothing about a user in its own memory between requests is called a **stateless server**. Any copy of it can handle any request. ✅

Café version: a cook who reads everything they need from the order ticket, instead of trying to *remember* you from last time. Any cook can pick up any ticket.

So if servers mustn't remember... where *does* Alice's session go? 🤔`,words:["session data","stateless server"],quiz:{q:"Why does keeping Alice's session in server 1's memory break things?",options:["Server 1 will run out of memory","Her next request may go to a different server, which doesn't have her session","The load balancer deletes sessions"],answer:1,why:"The balancer may send any request to any server, so memory on one server can't be relied on."}},{emoji:"🗄️",title:"The fix: a shared store everyone can reach",explain:{what:"Session data moves out of each server's memory into a shared store, such as Redis or the database, that every server can reach.",how:"The client sends a session token with each request; whichever server gets it looks the token up in the shared store.",why:"Servers become stateless, so you can add servers freely and survive one dying without anyone losing their session."},body:`Alice's session moves to a **shared store**: one place every app server can reach. 🗄️ That's either the database or, more often, a fast in-memory store such as **Redis** (a popular product built for exactly this kind of quick lookup).

How it works:
1. When Alice logs in, she's given a **session token**: a long random label her browser sends with every request.
2. Whichever server receives a request looks that token up in the shared store and finds "Alice, 2 books".

\`\`\`text
[Client] --> [Load balancer] --> [App 1] --+
                             --> [App 2] --+--> [Session store (Redis)]
                             --> [App 3] --+--> [Database]
\`\`\`

Stateless servers pay off **twice**: 💰💰

- **Easy scaling.** Need more capacity? Add a fourth server. The balancer starts using it, and it can serve anyone, because it doesn't need to remember anyone. This is horizontal scaling made simple.
- **Simple failover.** **Failover** means switching to a working part when one fails. If server 2 dies, the balancer stops sending to it, and nobody loses their session, because nothing lived there.

Café version: orders are written on a shared ticket rail, not in one cook's head. A cook can go home sick mid-shift and no order is lost. 🎫`,words:["shared store","Redis","session token","failover"],quiz:{q:"Which TWO benefits do stateless servers give you?",options:["Smaller databases and cheaper disks","Faster DNS and fewer clients","Easy horizontal scaling and simple failover"],answer:2,why:"Any server can serve any request, so you can add servers freely and a dead one costs nothing but capacity."}},{emoji:"👯",title:"Don't forget: the balancer can die too",explain:{what:"The load balancer can fail too, so a single one is a new single point of failure.",how:"Run at least two: an active balancer and a standby that takes over if the active one dies.",why:"Saying this shows you hunt for single points of failure everywhere, which interviewers specifically look for."},body:`You've just fixed one single point of failure (the lone app server). Look at the drawing again. What's now sitting alone in the middle? 👀

\`\`\`text
[Client] --> [Load balancer] --> [App 1], [App 2], [App 3]
               ^ only one of these!
\`\`\`

The load balancer is itself a box, and boxes die. If there's only one, you've just **moved** the single point of failure rather than removing it. 😬

The fix: always say you run **at least two** balancers. One is active; the other is a **standby**, a spare kept ready to take over the moment the active one fails.

\`\`\`text
            +--> [Load balancer A] (active)  --+
[Client] ---+                                  +--> app servers
            +..> [Load balancer B] (standby) ..+
\`\`\`

Café version: the host has a deputy at the next table. If the host faints, the deputy steps up and diners keep being seated. 🙋

This is a tiny sentence in an interview, *"and we run a standby balancer so it isn't a single point of failure"*, but it signals you think about failure everywhere, not just in the obvious places. Interviewers notice. ✨`,words:["standby"],quiz:{q:"You add a load balancer in front of three servers. What should you also mention?",options:["Run a standby balancer, so the balancer isn't a new single point of failure","Remove two of the servers","Store sessions on server 1"],answer:0,why:"One balancer just moves the single point of failure. A standby removes it."}},{emoji:"⚡",title:"The cache: a counter of ready-made sandwiches",explain:{what:"A cache is a small, fast in-memory store, such as Redis or Memcached, holding copies of popular data.",how:"It sits between the app servers and the database, so most reads are answered from memory and only some reach the database.",why:"Memory is roughly 100 to 1,000 times faster than disk, so a cache makes reads faster and protects the database."},body:`A database usually keeps data on **disk**: long-term storage that survives power cuts but is slow to read. One lookup takes a few milliseconds. **Memory** (the computer's short-term working space) is roughly **a hundred to a thousand times faster**. ⚡

A **cache** is a small, very fast store, kept in memory, holding copies of popular data. Two well-known products are **Redis** (yes, the same one from the session section) and **Memcached**.

Where does it sit? **Between the app servers and the database**:

\`\`\`text
[Client] --> [LB] --> [App servers] --> [Cache] --(only if needed)--> [Database]
\`\`\`

Café version: instead of making every sandwich from scratch in the back, keep a counter of ready-made popular ones at the front. 🥪 Most customers grab from the counter. Only an unusual order goes back to the kitchen.

Using a cache like this is called **caching**. When it works, most requests never touch the slow database at all, which makes pages faster *and* takes pressure off the database.

But a counter of ready-made sandwiches raises questions. How does a sandwich get *onto* the counter? How long can it sit there? What if the recipe changes? Those questions are the next three sections. 👇`,words:["cache","caching","Memcached","memory","disk"],quiz:{q:"Where does a cache usually sit in the design?",options:["In front of the load balancer","Inside the client's browser only","Between the app servers and the database"],answer:2,why:"The app servers ask the cache first and only go to the database when the cache can't answer."}},{emoji:"🔁",title:"Cache-aside: check the counter first",explain:{what:"Cache-aside is the usual caching pattern: check the cache, and only on a miss read the database and fill the cache.",how:"Hit: return the cached copy. Miss: read the database, store the result with a TTL (time to live), return it.",why:"It's simple, it only caches data people actually ask for, and the TTL limits how old a copy can get."},body:`The most common way to use a cache is called **cache-aside** (also called *lazy loading*, because data is only loaded into the cache when someone actually asks for it). 🔁

The server follows three steps:

1. **Ask the cache** for the item.
2. If it's there, that's a **hit**. Return it. Done! 🎯
3. If it's not there, that's a **miss**. Read the database, put a copy in the cache with a **TTL**, then return it.

**TTL** stands for *time to live*: how long a cached copy may be used before it's thrown away. It's the "sell by" sticker on the sandwich. 🏷️ With a 60-second TTL, a copy is trusted for one minute; after that, the next request is a miss and fetches a fresh copy.

\`\`\`text
Request for product 7
   |
   v
[Cache] -- hit --> return the copy (fast!)
   |
  miss
   v
[Database] --> save copy in cache with TTL --> return it
\`\`\`

Why "aside"? Because the cache sits *beside* the main path. The app server does the work of checking it and filling it; the database doesn't even know the cache exists.

Notice the TTL is a safety net: even if something goes wrong, no copy can be older than the TTL. ⏰`,words:["cache-aside","hit","miss","TTL"],quiz:{q:"Empty cache, 30-second TTL. Reads at 0 s, 10 s and 35 s. How many database reads?",options:["One","Two","Three"],answer:1,why:"0 s: miss, read, cached until 30 s. 10 s: hit. 35 s: expired at 30 s, so miss and read again. Two database reads."}},{emoji:"🤔",title:"When is a cache the right answer?",explain:{what:"A cache suits data that is read-heavy and can tolerate being slightly stale.",how:"Check the read-to-write ratio and ask whether a few seconds of old data would hurt anyone. If reads dominate and staleness is harmless, cache it.",why:"Interviewers want the justification, not just the box: the ratio and the staleness tolerance are what make a cache the right call."},body:`A cache isn't magic dust to sprinkle on everything. It's the right answer when **two things** are true: ✌️

1. **Reads greatly outnumber writes.** The data is **read-heavy**: looked at far more often than it's changed. Then almost every request is a fast hit.
2. **Slightly old data is acceptable.** A cached copy can be a few seconds out of date. Data that's out of date like this is called **stale data**.

The perfect example: a **product page read a million times a day and updated twice**. 🛍️

- Ratio: about **500,000 reads for every write**. Massively read-heavy. ✅
- If the description is a few seconds out of date after an edit, nobody is harmed. ✅

So the justification you'd say in an interview is literally those two facts: *"reads outnumber writes about 500,000 to 1, and a few seconds of staleness is harmless for a product description, so I'll add a cache."*

Where would a cache be a **poor** fit? Data that changes constantly (so copies are always out of date), or data where even a second of staleness is unacceptable, such as a bank balance you're about to spend from. 💳

Always tie the cache to the numbers. "Caches make things fast" isn't a reason. The read-to-write ratio is. 📊`,words:["read-heavy","stale data"],quiz:{q:"A product page is read a million times a day and updated twice. What justifies a cache?",options:["Huge read-to-write ratio, and slightly stale data is acceptable","Caches always make things faster","The page is updated often"],answer:0,why:"About 500,000 reads per write, and a few seconds of staleness is harmless for a description. Those two facts are the justification."}},{emoji:"🧹",title:"What a cache costs you",explain:{what:"A cache adds stale data, extra memory to run, and the thundering herd risk.",how:"Invalidate on write (delete the cached copy when the database changes), keep a TTL as a safety net, and let one request rebuild a hot key or refresh it early.",why:"Adding a cache with no invalidation plan is the most common beginner mistake; naming these costs shows you understand the trade-off."},body:`Every block brings a new problem. The cache brings three. 🧾

**1. Stale data.** 🥪 The admin changes the price. The cache still holds the old copy until its TTL runs out, so customers see the old price.

The fix is **invalidation**: when the server writes a change to the database, it also **deletes that item from the cache**. The next read is a miss, so it loads the fresh version. The TTL stays as a safety net in case an invalidation is ever missed. Getting invalidation right is famously the hard part of caching.

**2. Extra memory and another part to run.** One more box to pay for, watch and fix. 🔧

**3. The thundering herd.** 🐃🐃🐃 Imagine a **hot key**: one extremely popular item, say the homepage. Its cached copy expires. In that same instant, thousands of requests all miss, and **all of them hit the database together**. That stampede can knock the database over.

Two fixes:
- Let **only one** request rebuild the copy while the others wait briefly.
- **Refresh popular copies slightly before** they expire, so they never actually run out.

In an interview, never add a cache without saying: *"on write, I delete the key; the TTL is a safety net; and for very hot keys I'd guard against the thundering herd."* 🎤`,words:["invalidation","thundering herd","hot key"],quiz:{q:"What is the thundering herd problem?",options:["Too many app servers behind one balancer","A cache that never expires anything","A very popular cached item expires and thousands of requests hit the database at once"],answer:2,why:"When a hot key expires, every request misses together and stampedes the database. Fix: one rebuilder, or refresh early."}},{emoji:"🐍",title:"Cache-aside in real code",explain:{what:"A small Python version of cache-aside with a TTL and invalidation on write.",how:"Reads check the cache and its expiry time first; misses read the database and fill the cache; updates write the database then delete the cached copy.",why:"Seeing the logic in code makes the hit, miss and invalidation steps concrete and easy to explain aloud."},body:`Here's cache-aside in **Python** (a popular programming language that reads almost like English). A **dictionary** (a lookup table from a label to a value) stands in for Redis, and another one stands in for the database.

\`\`\`python
import time

cache = {}        # key -> (value, expires_at)
TTL_SECONDS = 60

def read_product(product_id, db):
    entry = cache.get(product_id)
    if entry and entry[1] > time.time():
        return entry[0]
    print("miss: reading the database")
    value = db[product_id]
    cache[product_id] = (value, time.time() + TTL_SECONDS)
    return value

def update_product(product_id, new_value, db):
    db[product_id] = new_value
    cache.pop(product_id, None)

db = {7: "Blue mug, £8"}
print(read_product(7, db))
print(read_product(7, db))
update_product(7, "Blue mug, £6", db)
print(read_product(7, db))
\`\`\`

What happens:
- \`read_product\` is a **function** (a named, reusable set of steps). It looks for the item. If the copy exists **and** its **expiry time** is still in the future, that's a hit: return it without touching the database.
- Otherwise it's a miss: read \`db\`, store the value with an expiry 60 seconds from now, return it.
- \`update_product\` writes the database **first**, then \`cache.pop(product_id, None)\` deletes the cached copy (the \`None\` means "don't complain if it isn't there"). That's invalidation on write. 🧹

Output:

\`\`\`text
miss: reading the database
Blue mug, £8
Blue mug, £8
miss: reading the database
Blue mug, £6
\`\`\`

First read misses, second hits, and after the price change the next read misses and gets the fresh £6. 🎉`,words:["Python","dictionary","function","expiry time"],quiz:{q:'Why does the third read print "miss" even though only a second has passed?',options:["The TTL ran out","update_product deleted the cached copy, so the next read must reload it","The cache is full"],answer:1,why:"Invalidation on write removed the copy, so the next read misses and fetches the fresh £6 price."}},{emoji:"📋",title:"Worked example: tracing the cache minute by minute",body:`The task: *"A product page is read a million times a day and updated twice a day. Make it fast."*

**Version 1, the skeleton:** every view hits the database. A million reads a day divided by 86,400 seconds is about **12 per second**, maybe 60 at peak. Not huge, but every view pays the database's wait, and we'd like room to grow.

**Version 2:** add a cache between app servers and database, cache-aside, 60-second TTL. Let's **trace** it, following each event step by step for product 7, starting with an empty cache:

| Time | Event | Cache before | Hit or miss | Database read? | Cache after |
|---|---|---|---|---|---|
| 0 s | Alice views | empty | miss | yes | p7, expires 60 s |
| 5 s | Bob views | p7 (exp 60) | hit | no | unchanged |
| 30 s | Admin edits | p7 (exp 60) | (write) | writes database | p7 deleted |
| 31 s | Cara views | empty | miss | yes, new version | p7, expires 91 s |
| 40 s | Dan views | p7 (exp 91) | hit | no | unchanged |

Out of four reads, only **two** touched the database. 🎯

Over a whole day with a 60-second TTL, product 7 costs at most about **1,440** database reads (one per minute) instead of a million. 🤯

And the edit at 30 s shows invalidation in action: without the delete, Cara would have seen the old price until 60 s.

The trade-off we accept: possible staleness if an invalidation is ever missed, plus the thundering-herd risk if this page is extremely hot when its copy expires.`,words:["trace"],quiz:{q:"With a 60-second TTL, roughly how many database reads per day does product 7 cost at most?",options:["About 1,440 (one per minute)","About a million","Exactly two"],answer:0,why:"Each copy lasts a minute, so at most one database read per minute: 24 × 60 = 1,440."}},{emoji:"🌍",title:"CDN: little kiosks all over the world",explain:{what:"A CDN is a network of edge servers worldwide that keep copies of static files near users.",how:"Requests go to the nearest edge server; it fetches from your origin server only the first time, then serves its own copy.",why:"It cuts latency by hundreds of milliseconds and removes most file traffic from your own servers."},body:`Users are spread around the world, and every network trip across an ocean costs **over a hundred milliseconds**. 🌊 Fetching a photo from a server on another continent is noticeably slow.

A **CDN** (*content delivery network*) is a network of **edge servers** in many cities. An edge server is a server placed near users, holding copies of files. 🗺️

They hold **static files**: files that are the same for everyone, such as images, videos, scripts and style sheets.

How it works:
1. The user's request goes to the **nearest** edge server.
2. If the edge has the file, it serves it straight away. Fast! ⚡
3. Only if the edge lacks the file does it fetch it **once** from your **origin server** (your own servers, where the original lives), then keep a copy for the next person.

\`\`\`text
[User in Lagos] --> [Edge server, Lagos] --(only first time)--> [Origin server]
[User in Tokyo] --> [Edge server, Tokyo] --(only first time)--> [Origin server]
\`\`\`

What you gain:
- **Lower latency**: hundreds of milliseconds saved.
- **Less bandwidth** on your own servers. **Bandwidth** is how much data a connection can carry per second, and it costs money.

What doesn't belong on a CDN: **personalised** responses, like "your feed", which differ for every user. 🙅

Café version: little kiosks in every neighbourhood selling the most popular items, so customers needn't travel to the main café.`,words:["CDN","edge server","static file","origin server","bandwidth"],quiz:{q:"Which of these should NOT be served from a CDN?",options:["A product photo",'A personalised "your feed" page',"The site's style sheet"],answer:1,why:"CDNs suit files that are the same for everyone. A personalised feed differs per user."}},{emoji:"📦",title:"Object storage: a warehouse with numbered shelves",explain:{what:"Object storage (like Amazon S3) holds large files cheaply and durably, each under a key.",how:"Store the file bytes in object storage and only the storage key in the database row; the CDN reads files from object storage.",why:"Keeping files out of the database keeps it small and fast, with quicker backups and lookups."},body:`Big files, like photos and videos, **don't belong in the database**. 🙅 A database is tuned for small, structured rows of data. Stuffing gigabytes of video into it makes backups huge and lookups slow.

Instead, put the file's raw data (its **bytes**; a **byte** is a tiny unit of computer data, and a video is millions of them) into **object storage**: a service for storing large files cheaply and durably, each one filed under a name. **Amazon S3** is the well-known example. It's cheap, extremely durable (files are very unlikely to be lost) and effectively unlimited. 📦

The database row then holds only the **storage key**: the short name the file is filed under, such as \`videos/42\`.

\`\`\`text
Database row:   video 42 | title "My cat" | key "videos/42"   <- tiny!
Object storage: "videos/42" -> [ 300 MB of video bytes ]       <- big
\`\`\`

The database stays small and fast. And the CDN from the previous section reads files **from object storage**, so popular files are copied out to edge servers near users.

Café version: the record book says "cake order #42 is on shelf 42" while the actual cake sits in the warehouse on that numbered shelf. 🎂 You'd never glue the cake into the record book.`,words:["object storage","byte","Amazon S3","storage key"],quiz:{q:"A user uploads a video. Where should its bytes go?",options:["Into a database column","Into the app server's memory","Into object storage, with only the key saved in the database"],answer:2,why:"File bytes go to object storage; the database stores just the short key that points to them."}},{emoji:"🎫",title:"Queue and workers: the ticket rail",explain:{what:"A queue holds tasks for later; workers in the background take them off and do them.",how:"The request handler writes a message to the queue and replies immediately; workers handle the messages separately.",why:"It keeps slow work off the request path, so users get fast replies and traffic spikes just lengthen the queue."},body:`Some work is **slow**, and the user doesn't need to wait for it: sending an email, resizing an image, making a video thumbnail. ⏳

If the code answering the request does that work right there, the user stares at a spinning wheel. 😴

Better: the request handler drops a short **message**, like *"make thumbnail for video 42"*, onto a **queue** (a waiting line of tasks for later) and **replies straight away**.

A queue run as its own service is a **message queue**; Kafka, Amazon SQS and RabbitMQ are common examples. Separately, **workers** (background programs) take messages off the queue one by one and do the work.

\`\`\`text
[User] --upload--> [App server] --"thumbnail for 42"--> [Queue] --> [Worker]
   ^                    |                                              |
   +---"uploaded! ✅"----+                        makes thumbnail later
\`\`\`

The **request path** is the work done between the user's request arriving and the response going back. The trick is keeping slow jobs *off* it. 🛣️

Benefits:
- ⚡ The user gets a **fast reply**.
- 🌊 A sudden spike of uploads just makes the queue **longer**, rather than crashing servers.
- 🛟 If the thumbnail service is down, uploads still succeed; the messages simply wait.

Café version: the ticket rail. The waiter clips your order up and goes back to the door; cooks work through the tickets. Slow orders don't block quick ones. 🎟️`,words:["queue","message queue","worker","request path"],quiz:{q:"With a queue, what does the request handler do with a slow job?",options:["Puts a message on the queue and returns quickly","Does it immediately while the user waits","Throws it away"],answer:0,why:"The handler writes a message and replies at once; background workers do the slow part."}},{emoji:"⏳",title:"What the queue costs you",explain:{what:"A queue trades instant results for speed: work completes eventually, and messages may be delivered more than once.",how:"Show a pending state in the user interface until the work finishes, and make workers idempotent so repeats are harmless.",why:"Naming the trade-off you accepted is exactly what the interviewer is listening for."},body:`The queue isn't free either. Two new problems. 🧾

**1. The result isn't ready immediately.** The thumbnail appears a second or a minute later. This is called **eventual completion**: the work *will* finish, just not before the reply goes back.

So the **user interface** (the screens and buttons the user sees) must handle a **pending state**: show "processing..." or a placeholder image until the thumbnail is ready. 🖼️ If you forget this, users see broken images and think the upload failed.

**2. Messages may arrive twice.** Queues usually deliver each message **at least once**: guaranteed to arrive, but occasionally *more* than once (say, if a worker crashed halfway and the message was handed out again). 🔁

So workers must be **idempotent**: doing the same task twice gives the same result as doing it once.

| Task | Idempotent? |
|---|---|
| "Write thumbnail to key \`thumbs/42\`" | ✅ Yes. Writing it twice leaves the same file |
| "Add £10 to the customer's balance" | ❌ No. Doing it twice adds £20! |

In an interview, say the trade-off out loud: *"I've accepted eventual completion. The thumbnail appears a little later, the app shows a pending state, and workers are idempotent because a message can be delivered twice."* 🎤`,words:["eventual completion","user interface","at least once","idempotent"],quiz:{q:"Why must queue workers be idempotent?",options:["So they run faster","So the queue stays short","Because a message may be delivered more than once, and repeating the task must be harmless"],answer:2,why:"At-least-once delivery means duplicates happen. Idempotent work gives the same result the second time."}},{emoji:"🐍",title:"The upload flow in code",explain:{what:"Code for the redesigned upload: store bytes, save a small pending row, queue a task, reply at once; a worker finishes later.",how:"handle_upload writes to storage and db then calls jobs.put; worker uses a while loop to take tasks and fill in the thumbnail key.",why:"It shows every rubric point in one place: queue, fast reply, pending state, idempotent worker, and bytes kept out of the database."},body:`Here's the whole upload redesign in Python. Python's built-in \`Queue\` stands in for a real message queue, and two dictionaries stand in for object storage and the database.

\`\`\`python
from queue import Queue

jobs = Queue()

def handle_upload(video_id, storage, db):
    storage[f"videos/{video_id}"] = b"...video bytes..."
    db[video_id] = {"key": f"videos/{video_id}", "thumbnail": "pending"}
    jobs.put(video_id)
    return {"status": "uploaded", "thumbnail": "pending"}

def worker(storage, db):
    while not jobs.empty():
        video_id = jobs.get()
        storage[f"thumbs/{video_id}"] = b"...small image..."
        db[video_id]["thumbnail"] = f"thumbs/{video_id}"

storage, db = {}, {}
print(handle_upload(42, storage, db))
print(db[42])
worker(storage, db)
print(db[42])
\`\`\`

Step by step:
- \`handle_upload\` puts the video bytes in **storage** under the key \`videos/42\`, and saves a tiny row in \`db\` with just the key and \`"pending"\`. No bytes in the database! 📦
- \`jobs.put(video_id)\` drops a task on the queue, and the function **returns straight away** with an honest "pending".
- \`worker\` runs separately. The **while loop** (code that repeats while a condition holds) keeps taking the next task until the queue is empty. It makes the thumbnail and updates the row.

Output:

\`\`\`text
{'status': 'uploaded', 'thumbnail': 'pending'}
{'key': 'videos/42', 'thumbnail': 'pending'}
{'key': 'videos/42', 'thumbnail': 'thumbs/42'}
\`\`\`

Running the worker twice for video 42 would just overwrite the same \`thumbs/42\` key: idempotent. ✅`,words:["while loop"],quiz:{q:"What does the user receive immediately after uploading?",options:["Nothing until the thumbnail is made","A reply saying uploaded, thumbnail pending","The finished thumbnail"],answer:1,why:"handle_upload returns at once with status uploaded and thumbnail pending; the worker fills it in later."}},{emoji:"🗃️",title:"Choosing a database: start relational",explain:{what:"Default to a relational database; choose NoSQL only for a specific reason about the access pattern.",how:"Relational databases give fixed schemas, transactions and joins. Key-value, document and wide-column stores each suit one particular access pattern.",why:'Interviewers penalise "NoSQL because it scales"; they reward a reason tied to how the data is read and written.'},body:`**Default choice:** a **relational database**, such as PostgreSQL or MySQL. 🗃️ Data lives in tables with a fixed **schema** (the agreed list of columns and their types, like a form with set boxes). You also get:
- **Transactions**: several changes that succeed or fail *together*. Pay *and* reduce stock, or neither. 💸
- **Joins**: combining tables in one **query** (a question you ask the database), such as orders plus customer names.

It will take you a long way. ✅

Pick a **NoSQL** store (a database that doesn't use fixed tables) only for a **stated reason** about the **access pattern**, meaning how the data is looked up and used:

| Type | Example | Pick it when... |
|---|---|---|
| **Key-value store** | Redis, DynamoDB | Every lookup is by one key, at very high rates |
| **Document store** | MongoDB | Each record is a self-contained blob whose shape changes often |
| **Wide-column store** | Cassandra | Huge write volumes, reads by **partition key** (the label that decides which group a row is stored with), and **consistency** can be relaxed |

**Consistency** means readers always see the latest saved data. "Relaxed" means a reader might briefly see slightly older data.

❌ *"NoSQL because it scales."* Not a reason.
✅ *"Every read is by short code, at 100,000 reads per second."* That's a reason. 🎯`,words:["relational database","schema","transaction","join","query","NoSQL","access pattern","key-value store","document store","wide-column store","partition key","consistency"],quiz:{q:"Which is a GOOD reason to choose a NoSQL key-value store?",options:['"NoSQL is more modern"','"Every read is by one short code, at 100,000 reads per second"','"NoSQL because it scales"'],answer:1,why:"A good reason names the access pattern: single-key lookups at very high rates."}},{emoji:"🪞",title:"Replication: photocopies of the record book",explain:{what:"Replication keeps full copies of the database: writes go to one primary, reads can go to any replica.",how:"The primary copies each change to replicas; if it dies, a replica is promoted.",why:"It scales reads and survives failure, at the cost of replication lag: a read just after a write may see old data."},body:`When the database gets busy, one option is **replication**: keeping full copies of the whole database on several machines. 🪞

- All **writes** go to one machine, the **primary**.
- The primary copies every change to the others, called **replicas**.
- **Reads** can go to any of them.

\`\`\`text
        writes
          v
      [Primary] --copies--> [Replica 1]
                --copies--> [Replica 2]
   reads spread across all three
\`\`\`

What you gain:
- 📈 **More read capacity.** Three machines can answer three times as many reads.
- 🛟 **A spare.** If the primary dies, a replica is promoted to become the new primary. That's failover for your database.

What it costs: **replication lag**. Copying takes time, so a replica may be a fraction of a second behind. A read **right after a write** can see old data. 😅

Example: you change your profile name, the page reloads, and the read happens to hit a replica that hasn't caught up yet, so your old name appears for a moment.

Café version: photocopies of the record book on several desks. Anyone can *look things up* at any desk, but all *changes* are written in the master copy first, and the photocopies are updated a moment later. 📚`,words:["replication","primary","replica","replication lag"],quiz:{q:"What does replication mainly scale?",options:["Reads (and it gives you a spare if the primary dies)","Writes","File storage for videos"],answer:0,why:"All writes still go to one primary, so replication scales reads and adds failover, not writes."}},{emoji:"🔪",title:"Sharding, and the order to scale in",explain:{what:"Sharding splits data across machines by a shard key; it is the last step in the scaling order.",how:"Each shard holds part of the data, so writes and storage are spread out. Scale in the order: index, cache, replicate, shard.",why:"Sharding first is a classic mistake; it's the costliest step because queries across shards become hard."},body:`Replication gives more copies of the **same** data. But what if there are too many **writes**, or simply too much data for one machine? 🤯

**Sharding** splits the data so each machine holds only **part** of it. Each part is a **shard**. A **shard key**, such as user id, decides which shard a row lives on.

\`\`\`text
user ids 0-999     -> [Shard A]
user ids 1000-1999 -> [Shard B]
user ids 2000-2999 -> [Shard C]
\`\`\`

Gain: each shard handles only a fraction of the writes and storage. 📈
Cost: any question needing data from **several** shards, and combining tables across them, becomes slow and complicated. 🧩

Café version: splitting the phone book into an A to M volume and an N to Z volume.

**The order to scale a database in** (say it out loud!):
1. 📇 Add an **index**: a sorted lookup the database keeps so it can find rows without scanning everything, like the index at the back of a book.
2. ⚡ Add a **cache**.
3. 🪞 Add **replicas**.
4. 🔪 Only then **shard**.

Sharding is a **last resort**, not an opening move. It sounds advanced, which tempts beginners, but it's the most expensive and complicated step. 🧯`,words:["sharding","shard","shard key","index"],quiz:{q:"What is the recommended order for scaling a database?",options:["Shard, replicate, cache, index","Cache, shard, index, replicate","Index, cache, replicate, shard"],answer:2,why:"Cheapest and simplest first: index, then cache, then replicas, and shard only as a last resort."}},{emoji:"🎤",title:"In the interview: mistakes to dodge, follow-ups to expect",body:`**Common mistakes** (and why they tempt people): 🚫
- **A cache with no invalidation plan.** "Caches make things fast" feels like enough. Always say: delete the key on write, TTL as a safety net.
- **Sessions in server memory.** Works on a laptop with one server. Say: servers are stateless; sessions live in a shared store.
- **One load balancer.** You fix one single point of failure and create another. Mention a standby.
- **Files in the database.** Feels tidy. Use object storage and keep only the key.
- **Slow work inline.** Thumbnails, emails and reports go on a queue; mention the pending state and idempotent workers.
- **Sharding first.** Sounds advanced, but it's the most expensive step.

**How to present:** draw the skeleton, name each box, then add blocks **one at a time**, each with a reason: *"reads outnumber writes 100 to 1, so a cache"*; *"thumbnails are slow, so a queue and workers"*.

**Follow-ups to expect:** 🎯
- *"What if the cache dies?"* Requests fall through to the database, which must cope briefly; the cache refills itself.
- *"Why stateless servers?"* Any server can serve any request, so you can add servers and survive one dying.
- *"What breaks at ten times the traffic?"* Walk left to right and name which box would **saturate** (hit its limit) first.

A simple, fully explained design beats a crowded one. 🏆`,words:["saturate"],quiz:{q:'The interviewer asks: "What happens if the cache dies?" Best answer?',options:["Everything stops working","Requests fall through to the database, which must cope briefly while the cache refills","Users must log in again"],answer:1,why:"The cache is a copy; the database still has the data. The risk is the extra load until the cache refills."}},{emoji:"🏁",title:"Recap",body:`You now know the building blocks behind almost every design. 🧰

- 🦴 **Skeleton:** client, DNS, load balancer, stateless app servers, database. Add everything else only when a requirement demands it.
- ⚖️ **Load balancer:** spreads requests (round robin, least connections, hashing) and skips dead servers via health checks. Run at least two.
- 😱➡️✅ **Stateless servers:** any server can serve any request, so session data lives in a shared store like Redis. This gives easy horizontal scaling and simple failover.
- ⚡ **Cache (Redis, Memcached):** between app servers and database, cache-aside with a TTL. Use it for read-heavy data that can be slightly stale. Costs: invalidation on write, extra memory, the thundering herd.
- 🌍 **CDN:** static files on edge servers near users. Not for personalised pages.
- 📦 **Object storage:** file bytes go here; the database keeps only the key.
- 🎫 **Queue plus workers:** slow work off the request path. The user gets a fast reply, the result arrives later (show a pending state), and workers must be idempotent.
- 🪞 **Replicas** scale reads and give failover, with replication lag. 🔪 **Shards** scale writes and storage, but make cross-shard questions hard.
- 📇 **Scaling order:** index, cache, replicate, shard.
- 🗃️ **Default to relational.** Pick NoSQL only for a stated access-pattern reason.

Every block: what it does, where it sits, when to add it, and what it costs. 🎉`,quiz:{q:"A user waits 40 seconds while a thumbnail is made. Best redesign?",options:["Buy a bigger server","Bytes to object storage, a pending row in the database, a message on a queue, reply at once; workers make the thumbnail later","Add a CDN in front of the app servers"],answer:1,why:"Queue plus workers removes the slow work from the request path; you accept eventual completion and show a pending state."}}],glossary:[{term:"building block",meaning:"One of the standard pieces, such as a cache or queue, that system designs are assembled from."},{term:"client",meaning:"The app or browser the user touches, which sends requests."},{term:"server",meaning:"A program and its machine that receive requests and answer them."},{term:"application server",meaning:"A server running your app's own code; often shortened to app server."},{term:"request",meaning:"One message from a client asking a server for something."},{term:"response",meaning:"The server's reply to a request."},{term:"database",meaning:"A program that stores data permanently and finds it again later."},{term:"DNS",meaning:"Domain name system: turns a name like example.com into a machine's numeric address."},{term:"skeleton",meaning:"The minimal starting design: client, DNS, load balancer, app servers, database."},{term:"latency",meaning:"How long one request takes to get its response, usually in milliseconds."},{term:"millisecond",meaning:"One thousandth of a second; written ms."},{term:"throughput",meaning:"How many requests a system handles per second."},{term:"QPS (queries per second)",meaning:"A common way to state throughput: requests handled each second."},{term:"single point of failure",meaning:"One part whose failure stops the whole system."},{term:"vertical scaling",meaning:"Growing by buying a bigger, more powerful machine."},{term:"horizontal scaling",meaning:"Growing by adding more identical machines that share the work."},{term:"load balancer",meaning:"A component that spreads incoming requests across several identical servers."},{term:"round robin",meaning:"Balancing rule where servers take turns: 1, 2, 3, 1, 2, 3."},{term:"least connections",meaning:"Balancing rule that sends each request to the least busy server."},{term:"hashing",meaning:"Turning something like a client address into a number, used here to choose a server."},{term:"health check",meaning:"A regular ping a load balancer sends to see whether a server is alive."},{term:"session data",meaning:"What a server must remember about a logged-in user between requests."},{term:"stateless server",meaning:"A server that keeps no per-user memory between requests, so any copy can serve anyone."},{term:"shared store",meaning:"One place, such as Redis or the database, that every server can read session data from."},{term:"Redis",meaning:"A popular fast in-memory store, used for caches and session data."},{term:"session token",meaning:"A long random label the client sends with each request to identify its session."},{term:"failover",meaning:"Switching automatically to a working part when one part fails."},{term:"standby",meaning:"A spare component kept ready to take over if the active one fails."},{term:"cache",meaning:"A small, very fast in-memory store holding copies of popular data."},{term:"caching",meaning:"Using a cache so that repeated reads skip the slower database."},{term:"Memcached",meaning:"A popular in-memory cache product, similar in role to Redis."},{term:"memory",meaning:"A computer's fast, short-term working space; much faster than disk."},{term:"disk",meaning:"Long-term storage that survives power cuts but is slower to read than memory."},{term:"cache-aside",meaning:"Caching pattern: check the cache, and on a miss read the database and fill the cache."},{term:"hit",meaning:"When the requested item is found in the cache."},{term:"miss",meaning:"When the requested item is not in the cache, so the database must be read."},{term:"TTL",meaning:"Time to live: how long a cached copy may be used before it is discarded."},{term:"read-heavy",meaning:"Describes data that is read far more often than it is changed."},{term:"stale data",meaning:"A copy that is out of date compared with the real data."},{term:"invalidation",meaning:"Deleting a cached copy when the real data changes, so the next read fetches fresh data."},{term:"thundering herd",meaning:"When a popular cached item expires and many requests hit the database at once."},{term:"hot key",meaning:"A cached item that is requested extremely often."},{term:"Python",meaning:"A popular programming language whose code reads almost like English."},{term:"dictionary",meaning:"A Python lookup table that maps each label to a value."},{term:"function",meaning:"A named, reusable set of steps in code that takes inputs and does a job."},{term:"expiry time",meaning:"The moment after which a cached copy is no longer trusted."},{term:"trace",meaning:"Following a sequence of events step by step to see exactly what happens."},{term:"CDN",meaning:"Content delivery network: servers worldwide holding copies of files near users."},{term:"edge server",meaning:"A CDN server placed near users that holds copies of files."},{term:"static file",meaning:"A file that is the same for every user, such as an image or style sheet."},{term:"origin server",meaning:"Your own server holding the original files that a CDN copies from."},{term:"bandwidth",meaning:"How much data a connection can carry each second."},{term:"object storage",meaning:"A service for storing large files cheaply and durably, each under a key."},{term:"byte",meaning:"A tiny unit of computer data; files are made of many bytes."},{term:"Amazon S3",meaning:"Amazon's well-known object storage service."},{term:"storage key",meaning:"The short name a file is filed under in object storage, such as videos/42."},{term:"queue",meaning:"A waiting line of tasks to be done later, in order."},{term:"message queue",meaning:"A queue run as its own service, such as Kafka, Amazon SQS or RabbitMQ."},{term:"worker",meaning:"A background program that takes tasks off a queue and does them."},{term:"request path",meaning:"The work done between a request arriving and its response being sent."},{term:"eventual completion",meaning:"The work will finish, but only some time after the reply is sent."},{term:"user interface",meaning:"The screens, buttons and images that a user sees and touches."},{term:"at least once",meaning:"Delivery promise where every message arrives, but occasionally more than once."},{term:"idempotent",meaning:"Doing the same task twice gives the same result as doing it once."},{term:"while loop",meaning:"Code that keeps repeating its steps as long as a condition holds."},{term:"relational database",meaning:"A database storing data in tables with fixed columns, such as PostgreSQL or MySQL."},{term:"schema",meaning:"The agreed list of columns and their types for a database table."},{term:"transaction",meaning:"Several database changes that all succeed together or all fail together."},{term:"join",meaning:"Combining rows from two tables in one database question."},{term:"query",meaning:"A question you send to a database to read or change data."},{term:"NoSQL",meaning:"Databases that do not use fixed tables, such as key-value or document stores."},{term:"access pattern",meaning:"How data is looked up and used, such as always by one key."},{term:"key-value store",meaning:"A NoSQL store where every lookup is by a single key."},{term:"document store",meaning:"A NoSQL store holding self-contained records whose shape can change."},{term:"wide-column store",meaning:"A NoSQL store built for huge write volumes, read by partition key."},{term:"partition key",meaning:"The label that decides which group of machines a row is stored with."},{term:"consistency",meaning:"The promise that readers always see the latest saved data."},{term:"replication",meaning:"Keeping full copies of a database on several machines."},{term:"primary",meaning:"The one database machine that receives all writes in replication."},{term:"replica",meaning:"A copy of the database that receives changes from the primary and serves reads."},{term:"replication lag",meaning:"The short delay before a replica catches up with the primary."},{term:"sharding",meaning:"Splitting data across machines so each holds only part of it."},{term:"shard",meaning:"One slice of the data, stored on its own machine."},{term:"shard key",meaning:"The value, such as user id, that decides which shard a row lives on."},{term:"index",meaning:"A sorted lookup a database keeps so it can find rows without scanning everything."},{term:"saturate",meaning:"To reach full capacity, so a part cannot handle any more work."}]};export{e as default};
