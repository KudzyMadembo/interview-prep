const e={id:"sd-consistency-availability",unitId:"system-design-fundamentals",order:4,title:"Consistency, availability and the trade-offs you must name",summary:"When data is copied across several machines and the network between them breaks, a system must choose between answering with possibly stale data and refusing to answer until the copies agree. This lesson explains that choice (the CAP theorem), the everyday consistency problems it causes such as replication lag, and the tools for surviving failures: read-your-writes, idempotency keys, timeouts, retries with backoff and circuit breakers. The skill being tested is choosing per feature and saying what the user experiences.",keyPoints:["CAP: during a network partition you must choose consistency (refuse or delay until replicas agree) or availability (answer, possibly with stale data). Partitions will happen, so that is the real choice.","Choose per feature: payments and ledgers pick consistency; like-counts and feeds pick availability.","Strong consistency means every read sees the latest write; eventual consistency means replicas catch up after a delay.",'Replication lag explains "I posted but cannot see it"; fix with read-your-writes (route the author to the primary briefly) or by showing the write on the client.',"An idempotency key makes retries safe: the server stores the result under the key and returns it again on a repeat instead of re-doing the work.","Design for failure: health checks, replicas with failover, timeouts, retries with exponential backoff and jitter, circuit breakers, and dead-letter queues."],body:"",resources:[{title:"Hello Interview: Core concepts",url:"https://www.hellointerview.com/learn/system-design/in-a-hurry/core-concepts",type:"article",free:!0},{title:"System Design Primer: Consistency patterns and availability patterns",url:"https://github.com/donnemartin/system-design-primer#consistency-patterns",type:"article",free:!0},{title:"ByteByteGo: System Design 101 (GitHub)",url:"https://github.com/ByteByteGoHq/system-design-101",type:"article",free:!0}],video:{youtubeId:"VdrEq0cODu4",title:"CAP Theorem in System Design Interviews",channel:"Hello Interview"},check:[{q:"Two replicas lose contact with each other mid-request. Explain the choice CAP forces on you here and give one feature that should pick each side.",rubric:["Partitions are not optional, so the real choice is consistency versus availability during a partition","Choosing consistency means refusing or delaying answers until replicas agree; choosing availability means serving possibly stale data","Payments or ledgers should pick consistency; like-counts or feeds should pick availability","State that choosing per feature is more credible than one answer for the whole system"]},{q:"A user posts a comment and immediately refreshes but does not see it. Diagnose the likely cause and describe two ways to fix the experience.",rubric:["Replication lag: the write went to the primary and the read came from a replica that has not caught up","Route that user's next reads to the primary for a short window (read-your-writes)","Or have the client show its own write locally until replication catches up","Explain that eventual consistency is fine for other viewers but not for the author"]},{q:"A payment request times out and the client retries. What goes wrong without an idempotency key, and how does the key fix it in practice?",rubric:["Without it the charge may execute twice because the first request may have succeeded","The client sends a unique key with the request and the server stores the result under that key","A retry with the same key returns the stored result instead of charging again","Mention this pairs with timeouts, retries with backoff and other failure-handling measures"]}],bites:[{emoji:"🎟️",title:"The last concert ticket",body:`A shop has **two tills**. Each cashier keeps a notebook saying how many concert tickets are left. Normally they shout updates across the shop: *"Sold one, 9 left!"*

Then a delivery van parks between them. 🚚 They can't hear each other any more.

A customer walks up to till A: *"I'd like the last ticket, please."* The cashier has two choices:

1. **Sell it**, and risk that till B is selling the *same* last ticket at this very moment. Two happy customers now, one furious customer later.
2. **Refuse**: *"Sorry, I can't sell until I can check with the other till."* Nobody gets the wrong ticket, but the shop loses a sale and the customer is annoyed.

There's no third option that is **always correct and always open**. 🤔

That little scene is the central trade-off for big apps that keep their data on several machines at once. Networks fail, and when the copies can't talk, the system must choose between being **correct** and being **open**. Interviewers love this topic, because a strong candidate doesn't give one answer for the whole app: they choose differently for each feature and explain what the user sees.

**In this lesson you'll learn to:**
- explain the famous CAP theorem in one sentence and apply it,
- diagnose *"I posted a comment and it vanished!"* and fix it two ways,
- stop a payment being charged twice when a phone retries,
- and answer *"what if this machine dies?"* with a named pattern.`,quiz:{q:"While the van blocks them, which option keeps the shop OPEN?",options:["Refusing until the tills can talk","Selling with whatever your notebook says","Closing both tills"],answer:1,why:"Selling from your own notebook keeps the till open but risks two people buying the same ticket. Refusing keeps things correct but turns customers away. That's the trade-off."}},{emoji:"🍽️",title:"The cast: clients, servers, databases",explain:{what:"A distributed system is one app running on many machines that talk over a network: clients send requests to servers, which use databases.",how:"The client sends a request across the network, a server handles it, reads or saves data in a database, and returns a response. Big apps run many servers and many database machines.",why:"Many machines give speed and survive failures, but once data lives in several places, those places can disagree, which creates every problem in this lesson."},body:`Quick introductions, using a restaurant. 🍽️

- The **client** is the app on your phone or the website in your browser. The diner.
- A **request** is a message the client sends asking for something: "show my feed", "pay £20". The order.
- A **server** is a computer (or the program on it) that receives requests and sends back answers, called **responses**. The kitchen.
- A **database** is the program that stores data permanently, so it's still there tomorrow. The record book.
- A **network** is the cables and radio links that carry messages between machines. The waiters running between tables and kitchen.

\`\`\`text
[client] --request--> [server] ---> [database]
   ^                     |
   +-----response--------+
\`\`\`

Small apps have one server and one database in one place. Big apps spread their work and data over **many** machines, often in different buildings or countries, that talk to each other over a network. That's called a **distributed system**: one app, many machines.

Why bother? Two reasons:
- **Speed**: many machines can share millions of requests.
- **Survival**: if one machine breaks, others carry on.

But the moment data lives on more than one machine, a new question appears: *do all the machines agree about what the data says?* That question is this whole lesson.`,words:["client","request","server","response","database","network","distributed system"],quiz:{q:'What makes a system "distributed"?',options:["It has a website and an app","Its work and data are spread over several machines that talk over a network","It stores data permanently"],answer:1,why:"Distributed means many machines cooperating over a network. Storing data permanently is what any database does, distributed or not."}},{emoji:"📒",title:"Copies of the data: primary and replicas",explain:{what:"A replica is a copy of the data on another machine. The primary is the one copy that accepts writes; replication copies each change from the primary to the replicas.",how:"Writes go to the primary, which confirms them and then sends each change to the replicas in the background. Reads are spread across the replicas.",why:"Copies share the reading work and let the system survive a machine dying. But because copying happens after the write is confirmed, replicas can briefly be behind."},body:`Big apps keep **several copies** of their data on different machines. Each copy is a **replica**: like the second notebook at the other till.

Why copy?
- **Share the reading**: millions of people reading posts can be spread across many copies.
- **Survive failure**: if one machine dies, a copy elsewhere still has the data.

But if everyone could write to any copy at any time, they'd quickly disagree. So the usual set-up is:

- One copy is the **primary** (the head cashier's notebook). **All writes** (saving new or changed data) go there.
- The other copies are **replicas**. They copy every change from the primary and mostly answer **reads** (requests that only fetch data).
- Copying each change from the primary to the replicas is called **replication**.

\`\`\`text
            writes
 client ------------> [PRIMARY]
                        |   |
           replication  |   |  replication
                        v   v
 client <--reads-- [REPLICA 1] [REPLICA 2] --reads--> client
\`\`\`

Step by step, when you publish a post:
1. Your request goes to the primary, which saves the post.
2. The primary tells you "done!".
3. In the background, the primary sends the change to each replica.
4. Each replica saves its copy.

Notice that step 2 happens **before** steps 3 and 4 finish. That tiny gap is going to cause trouble. 👀`,words:["replica","write","primary","read","replication"],quiz:{q:"You publish a post. Where does the write go first in a primary-and-replicas set-up?",options:["To the primary","To every replica at once","To whichever replica is nearest"],answer:0,why:"All writes go to the primary, which then replicates the change to the replicas. Having one place that accepts writes stops copies from disagreeing about the order of changes."}},{emoji:"⏳",title:"Replication lag: copies running late",explain:{what:"Replication lag is the delay between a change being saved on the primary and that change reaching a replica.",how:"The primary confirms the write first, then sends it to replicas in the background. Until it arrives, a replica still returns the old data.",why:"Reads from a lagging replica are stale. Whether that matters depends on the reader and the data, which drives most consistency decisions."},body:`Copying a change from the primary to a replica takes time. That delay is called **replication lag**.

Usually it's tiny: a few **milliseconds** (thousandths of a second). But when the system is busy, or a replica is far away, it can grow to whole seconds. Like the shouted update taking a moment to reach the other till across a noisy shop. 📣

Let's trace one change with a 2-second lag:

| Time | Primary says | Replica says | Fresh? |
|---|---|---|---|
| 0.0 s | comment saved ✅ | (nothing yet) | ❌ behind |
| 0.3 s | comment there | (nothing yet) | ❌ behind |
| 1.0 s | comment there | (nothing yet) | ❌ behind |
| 2.0 s | comment there | comment arrives ✅ | ✅ caught up |

Between 0.0 and 2.0 seconds, anyone reading from the replica gets **stale** data: data that was correct once but is now out of date.

Is stale data a problem? It depends **who** is reading and **what** they're reading:
- A stranger seeing your comment 2 seconds late: nobody notices. 😴
- **You**, seeing your own comment vanish right after posting: looks like the app lost it. 😱
- A bank balance that's 2 seconds old: could let someone spend money twice. 💸

Keep that "it depends what's being read" idea. It's the key to the rest of the lesson.`,words:["replication lag","millisecond","stale"],quiz:{q:"Lag is 2 seconds. A friend reads your new comment from a replica 0.5 seconds after you post. What do they see?",options:["Your comment","An error","The page without your comment, because the replica hasn't caught up"],answer:2,why:"At 0.5 seconds the change hasn't reached the replica yet (it arrives at 2.0 s), so the replica returns stale data: the page as it was before."}},{emoji:"🚧",title:"Network partitions: when copies can't talk",explain:{what:"A network partition is when machines can't reach each other because the network between them failed, even though each machine still works.",how:"A link between machines or buildings breaks. Each side keeps running and keeps getting requests, but can't check with the other side until the link heals.",why:"Partitions happen regularly in big systems, so you must decide in advance what each side does when it can't check with the other."},body:`Now the van parks between the tills. 🚚

A **network partition** is when some machines **can't reach** others because the network between them has failed, even though **every machine is still running**. A cable gets cut, a piece of network equipment restarts, a connection between two data centres (buildings full of servers) goes down.

\`\`\`text
   London                         Dublin
 [Replica R1]  ---- X X X ----  [Replica R2]
  running ✅      link broken     running ✅
  users in London still reach R1; users in Dublin still reach R2
\`\`\`

The machines aren't broken. They just can't hear each other. So each one faces the shop's dilemma: a user asks for something, and the machine **can't check** whether the other side has newer data.

**Partitions are not rare or optional.** Across thousands of machines, cables and buildings, something is always failing somewhere. Big companies plan for partitions the way airlines plan for bad weather: not if, but when. 🌧️

Here's the order of things during a partition:
1. The link breaks. Both sides keep running.
2. Requests keep arriving on both sides.
3. Each side must decide, for each request: answer with what I have, or refuse until I can check?
4. Later, the link heals and the two sides must sort out any differences.

Step 3 is where the famous theorem comes in.`,words:["network partition","data centre"],quiz:{q:"During a network partition, the machines on each side are...",options:["Still running, but can't reach each other","Switched off","Deleting their data"],answer:0,why:"That's what makes partitions tricky: both sides keep working and keep getting requests, but can't compare notes."}},{emoji:"⚖️",title:"Consistency, availability, partition tolerance",explain:{what:"Consistency: every read sees the latest write. Availability: every request gets a non-error answer. Partition tolerance: the system keeps working during a partition.",how:"During a partition a replica can't confirm it has the latest data, so it must either answer anyway (keeping availability) or refuse (keeping consistency).",why:"These precise definitions are what the CAP theorem is built on. Using them exactly is what separates a clear answer from a vague one."},body:`Three words, each a promise a system might make. Learn them precisely. 🎯

**Consistency (C):** *every read returns the most recent successful write.* Both tills always show the same, current count. Ask any copy, get the newest answer.

**Availability (A):** *every request gets a non-error answer.* Both tills stay open. Ask any working copy, and it answers, though not necessarily with the newest data.

**Partition tolerance (P):** *the system keeps working in some way during a network partition.* The shop doesn't shut completely because of a van.

Watch how C and A pull against each other **during a partition**:

| A user asks R1 for the ticket count during a partition | Keeps C? | Keeps A? |
|---|---|---|
| R1 answers with its own (maybe stale) number | ❌ might be old | ✅ answered |
| R1 says "error, try again later" | ✅ never wrong | ❌ refused |

There's no row with two ticks. R1 **can't know** the newest value without talking to R2, and it can't talk to R2. So it either answers (risking staleness) or refuses (risking annoyance).

⚠️ Careful: "consistency" here is a specific promise about reads seeing the latest write. Everyday English "consistent" (steady, reliable) is looser. In interviews, use the precise meaning.`,words:["consistency","availability","partition tolerance"],quiz:{q:"During a partition, a replica refuses a read because it can't confirm it has the newest data. Which promise is it keeping?",options:["Availability","Consistency","Neither"],answer:1,why:"Refusing means it never returns old data: that's consistency. It gives up availability, because the user got an error instead of an answer."}},{emoji:"🔺",title:"The CAP theorem, said properly",explain:{what:"The CAP theorem says a distributed data store can't guarantee consistency, availability and partition tolerance all at once. Since partitions happen, the real choice is C or A during a partition.",how:"CP: refuse or delay requests until replicas agree, so users see errors but never wrong data. AP: keep answering from whatever each replica has, then reconcile once the partition heals.",why:`You can't opt out of network failures, so "pick two" is misleading. Naming the real choice, and when it applies, shows you understand what users will actually experience.`},body:`A **theorem** is a statement that has been proven true. The **CAP theorem** says:

> A distributed data store can't guarantee all three of **C**onsistency, **A**vailability and **P**artition tolerance at the same time.

It's often summarised as *"pick two of the three"*. That summary **misleads**. 🚫

Why? Because you can't *choose* to have no partitions. Cables get cut whether you like it or not. A system that "gives up P" would simply stop working, or go wrong, the first time the network fails. So P isn't really optional. The honest version is:

> **When a partition happens, you must choose between consistency and availability.**

The two choices have names:

- **CP (choose consistency):** if a replica can't confirm it has the latest data, it **refuses or delays** the request (returns an error, or waits) until the replicas can agree again. Users may see errors, but **never wrong data**.
- **AP (choose availability):** every replica **keeps answering** with whatever it has, even if it might be stale, and the copies sort out their differences after the partition heals. Users always get an answer, but **sometimes an old one**.

And the good news: **when there's no partition, you can have both C and A.** Most of the time there's no partition. CAP is about what happens in the bad moments. ⛈️

So never say "I'd pick CA". Say: *"Partitions happen, so during one I'd choose C or A, and I'd choose per feature."*`,words:["theorem","CAP theorem","CP","AP"],quiz:{q:`A candidate says "I'll pick CA: consistent and available, no partitions." What's wrong?`,options:["Nothing, CA is the best choice","CA is slower than CP","You can't choose to have no partitions; networks fail, so during one you must pick C or A"],answer:2,why:`Partitions aren't optional. A "CA" system has simply not decided what to do when the network fails. The real choice is C or A during a partition.`}},{emoji:"🎫",title:"Trace: one partition, two choices",explain:{what:"A step-by-step run of a partition under each choice, for a ticket sale and for a like-count.",how:"Under CP, each replica refuses actions it can't confirm until the link heals. Under AP, each replica carries on and the copies combine their changes after healing.",why:"It shows the right choice depends on what's at stake: a double-sold seat is a disaster, a briefly-off like-count is invisible."},body:`Let's watch both choices play out. Two replicas, **R1 in London** and **R2 in Dublin**, both say \`stock = 1\` for the last concert ticket. At 12:00:00 the link between them breaks.

| Time | Event | CP choice (consistency) | AP choice (availability) |
|---|---|---|---|
| 12:00:00 | partition starts | R1 and R2 can't confirm with each other | same |
| 12:00:05 | Alice buys at R1 | R1 can't confirm with R2, says "try again" | R1 sells; R1 stock = 0 |
| 12:00:07 | Bob buys at R2 | R2 says "try again" | R2 sells; R2 stock = 0 |
| 12:01:00 | partition heals | Alice retries and gets the ticket ✅ | **two tickets sold for one seat** 😱 someone gets a refund |

For tickets, the CP column clearly wins: one minute of "try again" beats selling one seat twice.

**Now replay with a like-count.** A post has 100 likes on both replicas. During the partition, someone likes it via R1 and someone else via R2.

| Time | CP choice | AP choice |
|---|---|---|
| during partition | like button shows an **error** 🙃 | R1 shows 101, R2 shows 101 (each counted one) |
| after healing | likes go through | the replicas combine their changes: **102** ✅ |

Under AP, for one minute different people saw slightly different counts. Nobody noticed. Under CP, people saw errors on a like button, which is absurd.

**Same theorem, opposite answers**, because the **cost of being wrong** is different. 💡`,quiz:{q:"Under the AP choice, why did the like-count end up correct (102) while the ticket stock didn't?",options:["Like-counts are stored differently on disk","Two extra likes can simply be added together, but one seat can't be sold twice","AP doesn't work for numbers"],answer:1,why:"Likes from both sides can be combined after healing with no harm done. A single seat sold to two people can't be undone by combining; someone must be refunded."}},{emoji:"🧭",title:"Choose per feature",explain:{what:"Choosing consistency or availability separately for each feature, based on what being wrong would cost.",how:"For each feature ask what happens if a user sees stale data. Disaster (money, double-selling) means choose consistency; a briefly-off number means choose availability.",why:"One choice for the whole system is either slow and fragile everywhere or risky with money. Choosing per feature matches how real systems are built and is far more credible in interviews."},body:`The mark of a thoughtful candidate: **refusing to give one answer for the whole system.** A single app contains features where being wrong is a disaster and features where being wrong is invisible.

| Feature | Choose | Why: the cost of being wrong |
|---|---|---|
| payments, bank balances | **consistency** | a declined card is annoying; spending the same money twice is a disaster |
| a **ledger** (the official record of every money movement) | **consistency** | the books must always add up |
| stock of the last item, seat booking | **consistency** | selling one thing twice means refunds and fury |
| like-counts, view counts | **availability** | three likes behind for a few seconds is invisible |
| news **feeds** (the scrolling list of posts) | **availability** | a slightly old feed beats an error page |
| "who's online" dots | **availability** | a dot a few seconds late harms nobody |

**How to decide**, step by step:
1. Ask: *"If a user sees stale data here, what's the worst that happens?"*
2. If the answer is "money lost, item double-sold, law broken": choose **consistency** and accept occasional errors or waits.
3. If the answer is "a number is slightly off for a moment": choose **availability** and accept brief staleness.

A sentence interviewers love to write down:

> *"The ledger is strongly consistent; the like-counter is eventually consistent, because a stale count harms nobody but an error page does."*

(You'll meet "strongly" and "eventually" consistent properly in the next bite.)

Why is per-feature more credible? Because "strong consistency everywhere" makes the whole app slow and fragile, and "availability everywhere" lets money go wrong. Real systems mix both. 🧩`,words:["ledger","feed"],quiz:{q:'An app has a wallet balance and a "views" counter on videos. Which pairing is right?',options:["Both choose availability","Wallet: availability. Views: consistency","Wallet: consistency. Views: availability"],answer:2,why:"Wrong money is a disaster, so the wallet picks consistency. A view count a few seconds old harms nobody, so views pick availability."}},{emoji:"🤝",title:"Strong versus eventual consistency",explain:{what:"Strong consistency means every read sees the latest write. Eventual consistency means replicas may briefly disagree but catch up once updates arrive.",how:"Strong: route everything through the primary, or use a consensus protocol (Raft, Paxos) where a majority must agree before a write is confirmed. Eventual: confirm the write in one place and copy it to replicas in the background.",why:"Strong consistency costs latency and availability, so you only pay for it where stale data is dangerous. Eventual consistency is faster and always answers, fine where a few seconds of staleness is invisible."},body:`Two flavours of consistency you'll name constantly.

**Strong consistency:** a read **always** sees the latest write. Like a shared online document: the moment you type, everyone sees it.

How is it achieved? Two common ways:
1. Send **every** write and **every** read through the one primary. Simple, but the primary does all the work.
2. Use a **consensus protocol**: a set of rules by which a **majority** of replicas (more than half) must agree before a write counts as confirmed. The names to know are **Raft** and **Paxos**. With 5 replicas, at least 3 must say "saved" before the user hears "done".

The costs:
- **Latency** (waiting time) goes up, because every write waits for agreement.
- **Availability** goes down: if a majority can't be reached (say only 2 of 5 replicas are reachable), writes stop.

**Eventual consistency:** writes go to one place and spread to replicas in the background. Replicas may briefly disagree, but if no new writes arrive they will all **eventually** catch up and match. Like a rumour spreading through a village: everyone hears it, just not at the same moment. 🗣️
- Reads are fast and always answered.
- But a read may be a little old.

| | Strong | Eventual |
|---|---|---|
| reads see latest write? | always | after a short delay |
| speed | slower (waits for agreement) | faster |
| during a partition | may refuse | keeps answering |
| good for | money, stock, bookings | likes, feeds, view counts |`,words:["strong consistency","consensus protocol","majority","Raft","Paxos","latency","eventual consistency"],quiz:{q:"A system uses a consensus protocol with 5 replicas. Only 2 can be reached. What happens to writes?",options:["They continue normally","They stop, because a majority (3) can't agree","They go to the 2 replicas and are confirmed"],answer:1,why:"A majority of 5 is 3. With only 2 reachable, the protocol can't confirm writes, so it stops accepting them. That's strong consistency giving up availability."}},{emoji:"🏦",title:"ACID versus BASE",explain:{what:"ACID transactions are atomic, consistent, isolated and durable. BASE (basically available, soft state, eventually consistent) trades those guarantees for scale and availability.",how:"An ACID database makes a group of changes all-or-nothing, keeps its rules true, hides half-finished work and saves confirmed changes permanently. A BASE store answers from whatever it has and lets copies catch up later.",why:"Money and bookings need ACID's guarantees; counters and feeds don't, and BASE lets them spread across many machines cheaply. Picking the right one per feature is the same idea as CAP."},body:`Two more acronyms you'll hear when people describe databases.

First, a **transaction** is a group of changes that must **succeed or fail together**. Moving £50 from Alice to Bob is two changes: take £50 from Alice, add £50 to Bob. If only the first happened, £50 would vanish. 💸

**Relational databases** (ones that store data in tables of rows and columns, like linked spreadsheets) offer **ACID** transactions:

| Letter | Means | In the £50 example |
|---|---|---|
| **A**tomic | all changes happen, or none do | never "taken from Alice but not given to Bob" |
| **C**onsistent | the database's rules always hold | "a balance can't go below zero" is never broken |
| **I**solated | transactions running at the same time don't see each other's half-finished work | nobody sees the moment Alice is down £50 but Bob isn't up yet |
| **D**urable | once confirmed, the change survives a crash | the power cut one second later doesn't undo it |

(Notice: the C in ACID means "rules hold", which is **not** the same as the C in CAP. Annoying, but true.)

Many **NoSQL** databases (a broad family that doesn't use the classic tables-and-rows style, built to spread easily over many machines) offer **BASE** instead: **B**asically **A**vailable, **S**oft state, **E**ventually consistent. In plain words: always answers, data may be changing in the background, copies catch up eventually.

**Neither is better.** Moving money needs ACID. Counting video views doesn't: if two views are counted a second late, nobody minds, and BASE lets the count scale across many machines. ⚖️`,words:["transaction","relational database","ACID","NoSQL","BASE"],quiz:{q:"A transfer takes £50 from Alice, then the server crashes before adding it to Bob. Which ACID letter guarantees the money doesn't vanish?",options:["Atomic","Durable","Isolated"],answer:0,why:"Atomic means all-or-nothing: the half-done transfer is undone, so the money doesn't disappear. Durable is about confirmed changes surviving; this one was never confirmed."}},{emoji:"👻",title:'Trace: "I posted a comment and it vanished"',explain:{what:`Diagnosing the "my post vanished" puzzle: the write went to the primary, the read came from a replica that hadn't caught up.`,how:"Trace the timeline: write saved on the primary at 0.0 s, refresh served by a replica at 0.3 s, change arrives on the replica at 2.0 s. The gap is replication lag.",why:"Recognising replication lag as the cause, and that only the author is really hurt, leads to a cheap targeted fix instead of making the whole system strongly consistent."},body:`A classic interview puzzle. Priya posts a comment, refreshes immediately, and her comment **isn't there**. 😱 Did the app lose it?

The design: writes go to the **primary**; reads go to **replicas** to share the load. Replication lag is normally 50 ms, but during a busy spell it's 2 seconds.

\`\`\`text
 Priya --(1) post comment--> [App] --> [Primary DB]   comment saved at t=0.0s
                                            |
                                            +--copying (arrives t=2.0s)--> [Replica]
 Priya --(2) refresh at t=0.3s--> [App] --> [Replica]   comment not there yet!
\`\`\`

Step by step:

| Time | What happens | Priya sees |
|---|---|---|
| 0.0 s | comment saved on the primary; app says "posted!" | ✅ posted |
| 0.3 s | she refreshes; the read goes to a replica | ❌ no comment |
| 2.0 s | the change finally reaches the replica | (only if she refreshes again) ✅ |

**Diagnosis: replication lag.** The write went to the primary; the read at 0.3 s came from a replica that hadn't caught up.

Now the important part: **who is hurt?**
- **Other readers**: seeing Priya's comment 2 seconds late is fine. They never knew it existed. Eventual consistency is perfectly acceptable for them. 😴
- **Priya, the author**: it looks like data loss. She might post it again (a duplicate) or decide the app is broken.

So we don't need strong consistency for everyone. We only need to fix it **for the author**. Two ways to do that, next. 👉`,quiz:{q:"In the trace, why is eventual consistency fine for other viewers but not for Priya?",options:["Other viewers use a different app","Other viewers don't know the comment exists yet; Priya expects to see what she just wrote","Priya reads from the primary"],answer:1,why:"A stranger can't miss a comment they never knew about. The author knows she posted, so not seeing it looks like the app lost her data."}},{emoji:"🪞",title:"Two fixes: read-your-writes and showing it locally",explain:{what:"Read-your-writes guarantees the person who made a change always sees it. You can route their reads to the primary briefly, or show the change on their screen straight away.",how:"Routing: remember when the user last wrote; for the next few seconds send their reads to the primary. Client-side: after the server confirms, insert the new item into the user's own screen without waiting for a re-read.",why:"Only the author notices replication lag, so a targeted fix keeps fast eventual consistency for everyone else instead of paying for strong consistency everywhere."},body:`**Fix 1: read-your-writes routing.** *Read-your-writes* is a promise: **the person who made a change always sees it**, even if others see it a moment later.

How it works, step by step:
1. When Priya writes, the app records "Priya last wrote at 12:00:00" in her **session** (the small bundle of information the server keeps about one logged-in user's visit).
2. On each of Priya's reads, the app checks: did she write in the last, say, **10 seconds**?
3. If yes, her read goes to the **primary**, which definitely has her comment.
4. If no, or for anyone else, reads go to the replicas as usual.

\`\`\`text
Priya wrote 3 s ago?  yes --> read from [Primary]  (sees her comment ✅)
Bob (no recent write) ------> read from [Replica]  (may be 2 s behind, fine)
\`\`\`

Why 10 seconds? It comfortably covers normal lag, and only a tiny number of users are "recent writers" at any moment, so the primary isn't swamped.

**Fix 2: show it on the client.** The app on Priya's phone, the moment the server confirms "saved", **adds her comment to her own screen immediately**, without asking the server again. When the replica later catches up and her screen reloads, the real copy replaces the local one. Chat apps do this all the time: your message appears instantly, before anyone else has it. 💬

| | Read-your-writes routing | Show on client |
|---|---|---|
| where the fix lives | server | the app on the phone |
| extra load | a few reads hit the primary | none |
| covers other devices? | yes (same account) | only that device |

Both keep cheap eventual consistency for everyone else while making the author happy.`,words:["read-your-writes","session"],quiz:{q:"With read-your-writes routing, where does Bob's read go if he hasn't written anything recently?",options:["To a replica, as usual","To the primary","Nowhere, it's blocked"],answer:0,why:"Only users who wrote recently are sent to the primary. Everyone else reads from replicas, so the primary isn't overloaded."}},{emoji:"💥",title:"Design for failure: every box will die",explain:{what:"Designing for failure means having a named plan for each component dying: health checks, replicas with failover, and stateless servers behind a load balancer.",how:"The load balancer health-checks stateless servers and skips dead ones; database replicas take over through failover; if the cache dies, requests fall back to the database.",why:"In big systems something is always failing. Having no single point of failure means one dead machine causes a blip, not an outage, and interviewers expect you to say how."},body:`Assume **every box in your diagram will die** at some point. For each one, have a named answer. A component whose death stops everything is called a **single point of failure**, and interviewers hunt for them. 🔍

| Box | What if it dies? |
|---|---|
| an **app server** | It's **stateless** (keeps no user data on itself), and sits behind a **load balancer** that runs **health checks**. A dead server is simply skipped. |
| the **database** primary | It has replicas, ideally in different data centres, with automatic **failover**: a replica is promoted to become the new primary. |
| the **cache** | Requests fall through to the database, which must cope with the extra work until the cache fills up again. |

New words:
- **Stateless**: the server remembers nothing between requests; anything important lives in the database. So any server can handle any request, and losing one loses nothing. Like a call centre where any agent can pull up your file.
- **Load balancer**: a traffic cop that hands each incoming request to one of several identical servers, sharing the work (the load).
- **Health check**: the load balancer pings each server every few seconds ("are you alive?"). No answer means it stops sending requests there. 🩺
- **Failover**: switching to a backup when the main thing fails, like a co-pilot taking the controls.
- **Cache**: a small, very fast store of popular data, so most requests skip the slower database.

Step by step, when the primary database dies:
1. Health checks notice it's not answering.
2. One replica is chosen and promoted to primary.
3. Writes are redirected to the new primary.
4. A few seconds of writes may fail during the switch; clients retry.

That last step, retrying, sounds harmless. It isn't, as we'll see.`,words:["single point of failure","stateless","load balancer","health check","failover","cache"],quiz:{q:"Why does it help that app servers are stateless?",options:["They use less electricity","Any server can handle any request, so a dead one can just be skipped without losing data","They never crash"],answer:1,why:"Stateless servers keep nothing important on themselves. If one dies, the load balancer sends its requests elsewhere and no user data is lost."}},{emoji:"🔁",title:"Timeouts and retries with backoff and jitter",explain:{what:"A timeout caps how long you wait for a reply. A retry is another attempt. Exponential backoff doubles the wait between retries, and jitter adds a little randomness.",how:"Wait 100 ms, then 200, then 400 (doubling), each plus a small random extra, and stop after a retry limit.",why:"Timeouts stop one slow service freezing yours. Backoff and jitter stop thousands of clients retrying in lockstep and knocking a recovering service down again."},body:`When your server calls another service (say, the payment service), three tools keep you safe.

**1. Timeout:** the longest you'll wait for a reply before giving up. Without one, a slow service can leave your server waiting forever, and soon *all* your servers are stuck waiting. ⏰ Example: "give up after 2 seconds."

**2. Retry:** trying a failed request again. Many failures are brief (a dropped connection), so a second try often works.

**3. But not instantly, and not forever.** Imagine 10,000 phones all fail at once, then all retry at once, then all again... The struggling service gets hammered and never recovers. So we use:

- **Exponential backoff**: wait longer after each failure, **doubling** the wait each time.
- **Jitter**: add a small **random** extra amount to each wait, so clients spread out instead of retrying at the same instant.
- A **retry limit**: after, say, 4 attempts, give up and report the error.

The waits with backoff starting at 100 ms:

| Attempt | Base wait (doubling) | + jitter (random, up to 50 ms) | Actual wait, phone A | Actual wait, phone B |
|---|---|---|---|---|
| 1 fails | 100 ms | +12 / +41 | 112 ms | 141 ms |
| 2 fails | 200 ms | +33 / +5 | 233 ms | 205 ms |
| 3 fails | 400 ms | +27 / +48 | 427 ms | 448 ms |
| 4 fails | stop: report the error | | | |

Without jitter, phones A and B (and 9,998 others) would retry at exactly 100, 200 and 400 ms: a stampede. 🐃 With jitter, their retries trickle in.`,words:["timeout","retry","exponential backoff","jitter","retry limit"],quiz:{q:"Why add jitter to backoff?",options:["To make each retry faster","So thousands of clients don't all retry at exactly the same moment","To make the retry limit higher"],answer:1,why:"Without randomness, every client that failed together retries together, hammering the service in waves. Jitter spreads the retries out."}},{emoji:"🔌",title:"Circuit breakers and dead-letter queues",explain:{what:"A circuit breaker stops calling a failing service for a while and returns a fallback. A dead-letter queue holds messages that keep failing so a human can inspect them.",how:"After several failures in a row the breaker opens, skips calls and returns a fallback, then tests with one call before closing. A queue retries a failing message a few times, then moves it to the dead-letter queue.",why:"Breakers stop one broken service tying up all your servers. Dead-letter queues stop poison messages being retried forever. Both assume failure is normal."},body:`Two more safety tools, both borrowed from the real world.

**Circuit breaker.** In a house, a fuse trips when too much current flows, so one faulty kettle doesn't burn the house down. 🔌 In software, a **circuit breaker** watches calls to a service:

1. **Closed (normal):** calls go through.
2. After **many failures in a row** (say 5), it **opens**: for a short while (say 30 seconds), calls aren't even attempted. Instead it returns a **fallback** straight away: a sensible backup answer, like "recommendations unavailable" or a cached result.
3. After the pause, it lets **one test call** through. Success? Close again. Failure? Stay open a little longer.

Why? Without it, every request waits for a timeout on a service that's clearly down. All your servers end up tied up waiting, and one broken dependency takes down everything.

**Queues and dead-letter queues.** A **queue** is a waiting line of tasks handled later by background workers, like the ticket rail in a kitchen. 🎫 Two facts about queues:

- Most queues deliver each message **at least once**, which means **sometimes twice** (for example if a worker finished the job but crashed before saying "done"). So handlers must cope with repeats: doing the same task twice must not cause harm.
- Some messages fail **every** time (bad data, say). Retrying them forever wastes effort and blocks others. A message like that is nicknamed a **poison message**. After a few attempts, move it to a **dead-letter queue**: a side queue where failed messages wait for a human to inspect. 🪦

Notice the pattern: **repeats happen** (retries, at-least-once delivery). The next steps show how to make repeats harmless.`,words:["circuit breaker","fallback","queue","at least once","poison message","dead-letter queue"],quiz:{q:"A recommendation service has failed 20 times in a row. What does a circuit breaker do with the next request?",options:["Retries it 20 more times","Skips the call and returns a fallback straight away","Crashes the app"],answer:1,why:`An open breaker doesn't even try the broken service; it returns a fallback (like "recommendations unavailable") immediately, so your servers aren't stuck waiting.`}},{emoji:"💳",title:"The double-charge problem",explain:{what:"The double-charge problem: a retry after a lost reply repeats an action that already succeeded. Idempotent means doing something twice has the same effect as once.",how:"The server charges, the reply is lost, the client times out and retries, and the server treats the retry as new and charges again.",why:`The client can't tell "never arrived" from "worked but the reply was lost", so only the server can make repeats safe. Retrying a non-idempotent action without protection creates duplicates.`},body:`Here's the most practical failure in this lesson. 💳

1. A phone sends "charge £20" to the payment server.
2. The server charges the card. ✅
3. The reply is **lost on the way back** (the phone went into a tunnel).
4. The phone hits its timeout and **retries**.
5. The server sees what looks like a **brand-new** request and charges again. ✅
6. The customer has paid **£40**. 😡

What went wrong? The phone **can't tell the difference** between:
- "my request never arrived" (retrying is right), and
- "my request worked, but the answer got lost" (retrying is wrong).

From the phone's side, both look identical: silence, then a timeout.

So we can't fix this on the phone. The **server** must make repeats harmless. The word for "doing it twice has the same effect as doing it once" is **idempotent** (say "eye-dem-POH-tent"). Pressing a lift button twice still calls one lift. 🛗

Some actions are naturally idempotent:
- "set my name to Priya": doing it twice leaves the name as Priya.
- "delete photo 42": the second time there's nothing left to delete.

Some are **not**:
- "charge £20": twice means £40.
- "add 1 to the like-count": twice means +2.
- "place an order": twice means two parcels.

**Retries are only safe on idempotent actions.** For the others, we need a trick to make them idempotent. That trick is the idempotency key.`,words:["idempotent"],quiz:{q:"Which action is naturally idempotent?",options:['"Charge £20"','"Add 1 to the like-count"','"Set my email address to x@example.com"'],answer:2,why:"Setting a value to the same thing twice leaves it unchanged. Charging or adding 1 twice changes the result each time, so retries would cause duplicates."}},{emoji:"🔑",title:"Idempotency keys: the fix",explain:{what:"An idempotency key is a unique id the client attaches to one action, so the server can recognise retries of it.",how:"The client sends the same key with every attempt. The server stores the result under the key the first time; on a repeat it returns the stored result instead of doing the work again.",why:"It makes a non-idempotent action like a payment safe to retry, so a lost reply can't cause a double charge. It pairs with timeouts and backoff, which decide when and how often to retry."},body:`An **idempotency key** makes any action safe to retry. Here's how, step by step:

1. The **client** creates a unique id for this **one** action (this one purchase), for example \`k-81f\`. It's like a cloakroom ticket number. 🎫
2. It sends that key with **every attempt** of the action, including retries.
3. The **server** checks: have I seen this key before?
   - **No:** do the work (charge the card), then **store the result** under the key.
   - **Yes:** don't do the work again. **Return the stored result.**
4. A **new** purchase gets a **new** key.

Trace it:

| Attempt | Key | Seen before? | What the server does | Charges so far |
|---|---|---|---|---|
| 1 | k-81f | no | charges card, stores the reply under k-81f; reply lost on the way back | 1 |
| 2 (after 200 ms timeout + backoff) | k-81f | **yes** | returns the stored reply, **no charge** | 1 ✅ |
| new purchase | k-c42 | no | charges card | 2 |

The customer is charged **once per purchase**, however many retries the network forces.

**One subtlety worth saying out loud.** What if two retries arrive at the *same instant*, and both check "seen before?" before either has stored anything? Both would charge! So the check and the store must happen **together, as one step**: inside one database transaction, or with a **unique constraint** (a database rule that refuses to store the same key twice, so the second attempt fails instead of charging).

And the keys **work alongside** the other tools: timeouts decide **when** to retry, backoff decides **how often**, and the key makes each retry **safe**. 🔒`,words:["idempotency key","unique constraint"],quiz:{q:"A retry arrives with key k-81f, which the server has already stored. What should it do?",options:["Charge the card again, just in case","Return the stored result without charging","Reject it with an error and charge later"],answer:1,why:"Seeing a known key means this action already happened. Returning the stored result gives the client its answer with no second charge."}},{emoji:"🐍",title:"Idempotency keys in code",explain:{what:"A short Python function that charges once per idempotency key, plus a demo of a request and its retry.",how:"It looks up the key in a dictionary; if found it returns the stored response, otherwise it records the charge, stores the response under the key and returns it.",why:"Running the request twice with the same key leaves exactly one ledger entry, which is the whole point: retries become harmless."},body:`Here's a tiny **Python** version (Python is a programming language that reads almost like English). It's simplified, but every idea is real.

\`\`\`python
import uuid

results = {}   # idempotency key -> stored response

def charge(key, account, amount, ledger):
    if key in results:
        return results[key]
    ledger.append((account, amount))
    response = {"status": "charged", "amount": amount}
    results[key] = response
    return response

ledger = []
key = str(uuid.uuid4())
print(charge(key, "alice", 20, ledger))
print(charge(key, "alice", 20, ledger))   # retry with the same key
print(len(ledger))                         # 1, not 2
\`\`\`

Line by line:
- \`import uuid\` brings in Python's tool for making random unique ids (a **UUID** is a long random id like \`952e81c1-c11c-...\`, so unlikely to repeat that you can treat it as unique). \`import\` means "load this ready-made toolbox".
- \`results = {}\` makes an empty **dictionary**: a lookup table from each key to the response we sent. Anything after \`#\` is a **comment**, a note for humans.
- \`def charge(...)\` starts a **function**: a named, reusable recipe with inputs.
- \`if key in results:\` asks "have we handled this exact action already?" If so, \`return\` hands back the saved response and stops. No charge.
- Otherwise, \`ledger.append(...)\` does the real work: adds the charge to the end of the ledger **list**.
- The next two lines build a response and **store it under the key**, then return it.
- \`key = str(uuid.uuid4())\` is the client making one new key for this purchase (\`str\` turns it into text). It's reused for every retry.
- The two \`print\` calls (print shows a result on screen) simulate a request and its retry. Both show \`{'status': 'charged', 'amount': 20}\`.
- \`len(ledger)\` counts items in the ledger: **1**. The money moved once. 🎉

In a real system, \`results\` lives in a database with a unique constraint on the key, so two servers can't both record it.`,words:["Python","import","UUID","dictionary","comment","function","def","if","return","str","list","print","len"],quiz:{q:"If the second call used a NEW key (a fresh uuid), what would `len(ledger)` print?",options:["1","0","2"],answer:2,why:"A new key means a new action, so the server charges again and the ledger gets a second entry. That's correct for a genuinely new purchase, and exactly why retries must reuse the same key."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Saying "I'd pick CA".** It sounds like the best of both. Why it happens: the "pick two" summary. Fix: say *"partitions happen, so during one I'd choose C or A, per feature."*
2. **One answer for the whole system.** "We need strong consistency" everywhere makes everything slow and fragile. Fix: choose per feature and justify it by the **cost of being wrong**.
3. **Forgetting replication lag.** Adding read replicas quietly introduces stale reads. Fix: whenever you add replicas, say how the **author** will see their own writes (read-your-writes or showing it on the client).
4. **Retrying without idempotency.** Retries feel like pure safety, but on "charge £20" they cause duplicates. Fix: pair every retry with an idempotency key, or use a naturally idempotent action.
5. **Retrying instantly and forever.** Thousands of clients hammering a struggling service keep it down. Fix: backoff, jitter, a retry limit and a circuit breaker.
6. **Check-then-store as two steps.** Two simultaneous retries can both pass "seen before? no". Fix: do it in one transaction or with a unique constraint.
7. **"It won't fail."** Interviewers ask "what if this dies?" to hear a pattern. Fix: name one every time: replica and failover, timeout and fallback, queue and retry.`,quiz:{q:"You add read replicas to a social app. What should you mention in the same breath?",options:["How the author sees their own post despite replication lag","That replicas make writes faster","That the app is now CA"],answer:0,why:"Replicas introduce replication lag, and the author is the one who notices. Saying how you'll give them read-your-writes shows you saw the consequence."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**When you put a database or cache on the board,** say which consistency it gives and why that's acceptable for that feature: *"Feeds read from replicas, eventually consistent; that's fine because a post appearing a second late harms nobody."*

**If asked about CAP directly,** give the one-liner, then immediately apply it:
> *"During a partition you choose consistency or availability. For checkout I'd refuse rather than oversell; for the like-counter I'd serve a slightly stale number."*

Then describe **what the user experiences**: "they'd see 'please try again' at checkout" versus "they'd see 101 likes instead of 102 for a few seconds."

**Follow-ups to expect:**

| They ask | You answer |
|---|---|
| "A user can't see their own post. Why?" | replication lag; fix with read-your-writes routing or showing it on the client |
| "The client timed out. Is it safe to retry?" | only with an idempotency key (or a naturally idempotent action) |
| "What if the payment service is slow?" | timeout, retries with backoff and jitter, circuit breaker, fallback |
| "What does your queue do with a poison message?" | retry a few times, then move it to a dead-letter queue |
| "What if the primary database dies?" | health checks spot it, a replica is promoted (failover), clients retry safely |

The theme interviewers listen for: **you expect failure, you choose trade-offs per feature, and you can say what the user sees.** 💪`,quiz:{q:'Which answer to "Explain CAP" is strongest?',options:['"You pick two of three."','"During a partition you choose C or A. Checkout refuses rather than oversells; likes serve a stale count."',`"Always pick consistency, it's safest."`],answer:1,why:'It states the real choice correctly and applies it per feature, with what the user sees. "Pick two" misleads and "always consistency" ignores the cost.'}},{emoji:"🏁",title:"Recap: correct or open?",body:`Look at everything you can now explain:

- 🚧 **Partitions are unavoidable**, so CAP's real choice is **consistency or availability during a partition**.
- ⚖️ **Consistency** = refuse or delay until replicas agree (errors, never wrong data). **Availability** = answer with possibly stale data.
- 🧭 **Choose per feature:** payments and ledgers choose consistency; likes and feeds choose availability. Per-feature is the credible answer.
- 🤝 **Strong consistency** (every read sees the latest write, via the primary or a consensus protocol like Raft) costs latency; **eventual consistency** is fast and catches up later.
- 🏦 **ACID** for money, **BASE** for counters; neither is universally better.
- 👻 **Replication lag** causes "I can't see my own post". Fix with **read-your-writes** routing to the primary for a short time, or by **showing the write on the client**. Eventual consistency is fine for everyone else.
- 💥 **Every box dies:** stateless servers + health checks, replicas + failover, no single point of failure.
- 🔁 **Timeouts, retries with exponential backoff and jitter, circuit breakers, dead-letter queues** are the failure toolkit.
- 🔑 **Idempotency keys** make retries safe: store the result under the key and return it on a repeat, so a payment happens once.

Next up: the **✅ Check** step. You'll explain three of these out loud. You've got this! 🎉`,quiz:{q:"Last one! A payment request times out and the client retries with the same idempotency key. What happens?",options:["The card is charged twice","The server returns the stored result; the card is charged once","The payment is cancelled"],answer:1,why:"The server recognises the key, skips the work and returns the stored result. One purchase, one charge, however many retries."}}],glossary:[{term:"client",meaning:"The app on someone's phone or the website in their browser: the part that asks for things."},{term:"request",meaning:'A message a client sends to a server asking for something, like "show my feed" or "pay £20".'},{term:"server",meaning:"A computer, or the program on it, that receives requests and sends back answers."},{term:"response",meaning:"The answer a server sends back after a request."},{term:"database",meaning:"A program that stores data permanently and lets you look it up and change it later."},{term:"network",meaning:"The cables and radio links that carry messages between machines."},{term:"distributed system",meaning:"One app whose work and data are spread across many machines that talk to each other over a network."},{term:"replica",meaning:"A copy of the data kept on another machine, used to share reading and to survive failures."},{term:"write",meaning:"A request that saves new or changed data, like publishing a post."},{term:"primary",meaning:"The one copy of the data that accepts writes. The replicas copy their changes from it."},{term:"read",meaning:"A request that only fetches data that already exists, like showing a post."},{term:"replication",meaning:"Copying each change from the primary to the replicas."},{term:"replication lag",meaning:"The delay before a change on the primary reaches a replica. Usually milliseconds, sometimes seconds."},{term:"millisecond",meaning:"A thousandth of a second, written ms."},{term:"stale",meaning:"Out of date: data that was correct once but has since been changed somewhere else."},{term:"network partition",meaning:"When some machines can't reach others because the network between them failed, even though every machine is still running."},{term:"data centre",meaning:"A building full of servers, with power, cooling and fast connections."},{term:"consistency",meaning:"In CAP: every read returns the most recent successful write, whichever copy you ask."},{term:"availability",meaning:"In CAP: every request gets a non-error answer, though maybe not the newest data."},{term:"partition tolerance",meaning:"The system keeps working in some way while a network partition is happening."},{term:"theorem",meaning:"A statement that has been proven to be true."},{term:"CAP theorem",meaning:"A distributed data store can't guarantee consistency, availability and partition tolerance at once. In practice: during a partition, choose consistency or availability."},{term:"CP",meaning:"Choosing consistency during a partition: refuse or delay requests until copies agree, so users may see errors but never wrong data."},{term:"AP",meaning:"Choosing availability during a partition: keep answering from whatever each copy has, and sort out differences afterwards."},{term:"ledger",meaning:"The official record of every money movement, like a bank's account book. It must always add up."},{term:"feed",meaning:"The scrolling list of posts an app shows you, like an Instagram or news feed."},{term:"strong consistency",meaning:"Every read always sees the latest write, no matter which copy answers."},{term:"consensus protocol",meaning:"A set of rules by which a majority of copies must agree before a write counts as confirmed. Raft and Paxos are examples."},{term:"majority",meaning:"More than half. With 5 copies, a majority is 3."},{term:"Raft",meaning:"A well-known consensus protocol, designed to be easier to understand than Paxos."},{term:"Paxos",meaning:"The classic consensus protocol for getting several machines to agree on a value."},{term:"latency",meaning:"How long one request takes, from asking to getting the answer."},{term:"eventual consistency",meaning:"Copies may briefly disagree, but once updates stop arriving they all catch up and match."},{term:"transaction",meaning:"A group of changes that succeed or fail together, like taking money from one account and adding it to another."},{term:"relational database",meaning:"A database that stores data in tables of rows and columns, like linked spreadsheets, and offers ACID transactions."},{term:"ACID",meaning:"Atomic, consistent, isolated, durable: the four guarantees of a careful database transaction."},{term:"NoSQL",meaning:"A broad family of databases that don't use the classic tables-and-rows style, usually built to spread easily across many machines."},{term:"BASE",meaning:"Basically available, soft state, eventually consistent: always answers, and copies catch up later. Common in NoSQL stores."},{term:"read-your-writes",meaning:"A promise that the person who made a change always sees it, even if other people see it a moment later."},{term:"session",meaning:"The small bundle of information a server keeps about one logged-in user's visit, like who they are and when they last posted."},{term:"single point of failure",meaning:"One component whose failure stops the whole system."},{term:"stateless",meaning:"Remembering nothing between requests on the server itself, so any server can handle any request."},{term:"load balancer",meaning:"A traffic cop in front of several identical servers that hands each request to one of them and skips dead ones, sharing the load."},{term:"health check",meaning:'A regular "are you alive?" message to a server. No answer means it stops being sent requests.'},{term:"failover",meaning:"Switching to a backup automatically when the main component fails, like promoting a replica to primary."},{term:"cache",meaning:"A small, very fast store of popular data, so most requests skip the slower database."},{term:"timeout",meaning:"The longest you'll wait for a reply before giving up."},{term:"retry",meaning:"Trying a failed request again."},{term:"exponential backoff",meaning:"Waiting longer after each failed try, doubling each time: 100 ms, then 200, then 400."},{term:"jitter",meaning:"A small random extra added to each wait so many clients don't retry at exactly the same moment."},{term:"retry limit",meaning:"The maximum number of attempts before giving up and reporting the error."},{term:"circuit breaker",meaning:"A guard that stops calling a failing service for a while after repeated failures and returns a fallback instead, like a fuse tripping."},{term:"fallback",meaning:`A sensible backup answer used when the real one isn't available, like "recommendations unavailable".`},{term:"queue",meaning:"A waiting line of tasks that background workers pick up and handle later, in order."},{term:"at least once",meaning:"A delivery promise where every message arrives, but some may arrive more than once."},{term:"poison message",meaning:"A message in a queue that fails every time it's handled, for example because its data is broken."},{term:"dead-letter queue",meaning:"A side queue where messages that keep failing are moved so a human can inspect them, instead of retrying forever."},{term:"idempotent",meaning:"Doing it twice has the same effect as doing it once, like pressing a lift button twice."},{term:"idempotency key",meaning:"A unique id the client sends with one action and all its retries, so the server can recognise repeats and return the stored result."},{term:"unique constraint",meaning:"A database rule that refuses to store the same value twice, such as the same idempotency key."},{term:"Python",meaning:"A programming language (words and rules for instructing a computer) that reads almost like English."},{term:"import",meaning:"The Python word that loads a ready-made toolbox of code, like import uuid."},{term:"UUID",meaning:"A long random id, like 952e81c1-c11c-4685-ae54-fbadbd6f4cab, so unlikely to repeat that it's treated as unique."},{term:"dictionary",meaning:"A Python lookup table that stores pairs of a key and a value, written with curly brackets {}."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with # and the computer ignores it."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back a result. Created with def."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"if",meaning:'The Python word for "only do the indented lines when this is true", like if key in results:'},{term:"str",meaning:'A Python tool that turns a value into text, like str(42) giving "42".'},{term:"return",meaning:"Inside a function, hands a result back and stops the function."},{term:"list",meaning:"An ordered collection of items in Python, written with square brackets []."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"len",meaning:"A Python tool that counts the items in a collection: len([1, 2]) is 2."}]};export{e as default};
