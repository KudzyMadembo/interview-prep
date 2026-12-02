const e={id:"sd-interview-and-framework",unitId:"system-design-fundamentals",order:1,title:"What the design interview is, and a 40-minute framework",summary:'A system design interview hands you a vague prompt like "design a photo-sharing app" and watches how you turn it into a concrete plan. You are graded on four things: scoping, structure, depth and trade-offs, not on reciting a famous architecture. A fixed six-step framework with a time budget stops you freezing, stops you over-building, and lets you lead the conversation.',keyPoints:["Clarify before you draw: split requirements into functional (what it does) and non-functional (how many users, how fast, how available).","Interviewers score four things: scoping, structure, depth and trade-offs.","Six steps with a 40-minute budget: requirements 5, estimates 3, API 3, high-level design 12, deep dive 12, bottlenecks and trade-offs 5.","Write the step plan and agreed scope on the board so you can park questions for later without losing credit.","The deep dive is where depth is scored: give at least two options with costs, let the interviewer steer which part, and watch the clock.","There is no single right answer, so a memorised design fails; present choices as choices.","The two classic failures are too shallow (one server box and one database box) and too complex too early (heavy machinery for a thousand users)."],body:"",resources:[{title:"Hello Interview: System design in a hurry (introduction)",url:"https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction",type:"course",free:!0},{title:"Hello Interview: Delivery framework",url:"https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery",type:"article",free:!0},{title:"System Design Primer: How to approach a system design interview question",url:"https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question",type:"article",free:!0}],video:{youtubeId:"i7twT3x5yv8",title:"System Design Interview: A Step-By-Step Guide",channel:"ByteByteGo"},check:[{q:"Your interviewer says 'design a photo-sharing app' and goes quiet. Talk through what you do in the first five minutes and why you refuse to draw anything yet.",rubric:["Split requirements into functional (what it does) and non-functional (scale, latency, availability vs consistency)","Ask clarifying questions about users, read/write ratio and which features are in scope rather than assuming","Explain that scoping is being graded and that drawing first risks solving the wrong problem or over-engineering","Write the agreed scope or the step plan on the board so you can defer topics to the deep dive"]},{q:"You are 25 minutes in, the high-level diagram is done, and the interviewer asks how you keep IDs unique. Why is this the moment the framework was built for, and how do you handle the time budget?",rubric:["Recognise this as the deep-dive step where depth on one bottleneck is scored","Reason through options with trade-offs rather than guessing a single answer","Keep to roughly the planned 12 minutes and signal remaining items (trade-offs, wrap-up) so the clock works for you","Let the interviewer steer which component to go deep on"]},{q:"A friend says the way to pass is to memorise the Twitter architecture. Explain why that strategy fails against the four things interviewers actually score.",rubric:["Interviewers score scoping, structure, depth and trade-offs, not recall of a specific architecture","A memorised design does not adapt to the prompt's actual requirements and scale","Presenting choices as the only way loses trade-off credit; there is no single right answer","Mention the two classic failures: too shallow (server + database) or premature complexity (Kafka for a thousand users)"]}],bites:[{emoji:"🎉",title:'"Plan a party", and the two ways to fail',body:`A friend says: *"Can you plan a party?"* 🎉

**Option A:** you immediately book a hall for 500 people and hire a band. Then you discover they meant six friends and a pizza on Friday. 😬

**Option B:** you say *"we'll have food"*. That isn't a plan at all.

The useful move is to **ask first**: how many people? What budget? What date? What must happen? Only then do you plan, in a sensible order: guests, venue, food, music.

A **system design interview** is the software version of "plan a party". A **system** here means all the software pieces that work together to run an app, like the parts of a restaurant working together to serve dinner. The interviewer gives a deliberately vague **prompt** (the starting question), such as *"design a photo-sharing app"*, and then mostly **goes quiet**. There's no code to write and no single correct answer.

They want to watch you turn a fuzzy request into a concrete plan:
- which pieces you need,
- how data moves between them,
- what breaks under heavy traffic,
- and what each choice cost you.

New graduates usually fail in one of two ways: they **freeze** and draw something too simple to discuss, or they **panic** and throw every impressive technology they've heard of onto the board.

**This lesson gives you a fixed six-step routine with a time budget**, so you always know what to do next. You'll be able to open any design prompt calmly, explain what's being graded, run the clock, and handle the moment the interviewer says *"go deeper on that"*. 🧭`,words:["system design interview","system","prompt"],quiz:{q:"In the party story, what's the useful FIRST move?",options:["Ask how many people, what budget, what date and what must happen","Book the biggest hall to be safe",`Say "we'll have food" and stop`],answer:0,why:`Asking first avoids both failures: over-building (500-person hall) and under-planning ("we'll have food"). Design interviews work the same way.`}},{emoji:"🍽️",title:"The restaurant, part 1: who asks and who answers",explain:{what:"The basic pieces of any online system: clients ask, servers answer, requests and responses travel between them, the API lists what can be asked, and the database stores data.",how:"A client sends a request listed in the server's API; the server may read or write the database; then it sends a response back. In the restaurant: diner, order from the menu, kitchen, pantry, plate.",why:"Every design is built from these boxes. Naming them precisely lets you draw a design the interviewer can follow and probe."},body:`System design has its own vocabulary. We'll learn it through **one restaurant** that runs through every term. 🍽️

| Term | What it is | In the restaurant |
|---|---|---|
| **Client** | The program the user touches, such as a phone app or web browser | The diner: asks for things and receives them |
| **Server** | A program (and the machine running it) that waits for requests and answers them | The kitchen |
| **Request** | One message from client to server asking for something, like "give me this photo" | A single order |
| **Response** | The server's answer to a request | The plate that comes back |
| **API** | The list of requests a server accepts, with each one's inputs and outputs | The menu: you can only order what's on it |
| **Database** | A program that stores data permanently and finds it again later | The pantry plus the record book |

**API** stands for **application programming interface**.

Put together, one round trip looks like this:

\`\`\`text
[Client] --request: "show my feed"--> [Server] --"which photos?"--> [Database]
[Client] <--response: 20 photos------ [Server] <--photo list------- [Database]
\`\`\`

The diner orders from the menu (API), the kitchen (server) fetches ingredients from the pantry (database), and a plate (response) comes back.

**Why bother with these words?** Because a design interview is a conversation about boxes and arrows, and these are the most basic boxes. Using them precisely makes your drawing readable to the interviewer at a glance. 📐`,words:["client","server","request","response","API","application programming interface","database"],quiz:{q:"In the restaurant picture, what is the API?",options:["The kitchen","The pantry","The menu: the list of things you're allowed to order"],answer:2,why:"The API is the list of requests a server accepts, like a menu. The kitchen is the server and the pantry is the database."}},{emoji:"⏱️",title:"The restaurant, part 2: how fast, how many",explain:{what:"Latency is how long one request takes; throughput (often counted as QPS) is how many requests finish per second. Caches and CDNs are ways to make responses faster.",how:"A cache keeps copies of popular data in a very fast store so most requests skip the slower database; a CDN keeps copies of files like images on servers near users.",why:"Speed and capacity are what non-functional requirements ask about, and caches and CDNs are the usual tools to meet them, at the cost of sometimes serving slightly old copies."},body:`Two ways to measure "fast", and two speed-up tricks:

| Term | What it is | In the restaurant |
|---|---|---|
| **Latency** | How long **one** request takes, in **milliseconds** (ms; 1,000 ms is a second) | How long you wait for your plate |
| **Throughput** | How many requests the system finishes **per second** | How many plates leave the kitchen per hour |
| **QPS (queries per second)** | Throughput counted as requests per second | Orders served per second |
| **Cache** | A small, very fast store holding **copies** of popular data, so you skip the slower database | The tray of ready-made sandwiches by the till 🥪 |
| **CDN** (*content delivery network*) | Servers spread around the world that keep copies of files like images **close to users** | Little kiosks around town, so customers needn't travel to the main kitchen |

**Latency vs throughput** trips people up, so:
- **Latency is one diner's wait.**
- **Throughput is the whole room.**

A kitchen could serve 500 plates an hour (great throughput) while each diner still waits 40 minutes (bad latency). You care about both.

**Why do caches help?** Suppose the database takes 50 ms to find a photo list, and the cache takes 1 ms. If 90 of every 100 requests find their answer in the cache:

\`\`\`text
90 requests x 1 ms   =    90 ms
10 requests x 50 ms  =   500 ms
total for 100        =   590 ms   -> about 6 ms each on average
without the cache: 100 x 50 ms = 5,000 ms -> 50 ms each
\`\`\`

About **eight times faster** on average. Using a cache like this is called **caching**. ⚡ The catch: a cache holds **copies**, which can be slightly out of date. Remember that; it becomes a trade-off later.`,words:["latency","millisecond","throughput","QPS (queries per second)","cache","caching","CDN"],quiz:{q:"A kitchen serves 500 plates an hour, but each diner waits 40 minutes. Which is bad?",options:["Throughput","Latency","Both are fine"],answer:1,why:"500 plates an hour is good throughput (the whole room). A 40-minute wait is bad latency (one diner's experience)."}},{emoji:"🧩",title:"The restaurant, part 3: sharing the work",explain:{what:"Four ways to share work: load balancers spread requests over identical servers, replicas copy a database, shards split data across machines, and queues let tasks wait to be done later.",how:"A load balancer picks a server for each request; replicas each hold the full data so reads can be shared; shards each hold a slice; a queue holds tasks that another part handles when it can.",why:"These are the usual answers when one machine isn't enough, and knowing which fixes which problem (too many requests, too many reads, too much data, bursty work) is what structure and depth are scored on."},body:`When one of anything isn't enough, you add more and share the work. Four tools:

| Term | What it is | In the restaurant |
|---|---|---|
| **Load balancer** | Receives every request and hands it to one of several identical servers | The host who seats each party with the least busy waiter 🙋 |
| **Replica** | A full copy of a database on another machine, to share reads and survive a failure | A photocopy of the record book in the back office |
| **Shard** | One slice of a data set, split across machines | The A to M and N to Z volumes of a phone book 📚 |
| **Queue** | A waiting line of tasks: one part drops tasks in, another does them later | The ticket rail in a kitchen 🎫 |

How they differ:

\`\`\`text
Load balancer:  many requests  -> spread over  identical servers
Replica:        same data      -> copied onto  several machines   (more readers, survives failure)
Shard:          different data -> split across several machines   (each holds only part)
Queue:          tasks now      -> done         later              (smooths out bursts)
\`\`\`

A quick check on replicas vs shards: with **3 replicas** of a 900 GB database, each machine holds **all 900 GB**. With **3 shards**, each holds about **300 GB**. Replicas help when there are lots of **reads**; shards help when the data is too big for one machine.

**Why queues?** Uploading a photo might also mean making small preview versions of it. That can happen a few seconds later. Dropping it on a queue lets the upload reply instantly, like a waiter clipping your order to the rail instead of standing at the stove until it's cooked.`,words:["load balancer","replica","shard","queue"],quiz:{q:"Your data is too big to fit on one machine. Which tool fits?",options:["Shards: split the data so each machine holds a slice","Replicas: copy all the data onto more machines","A load balancer"],answer:0,why:`Replicas each hold everything, so they don't solve "too big". Shards split the data, so each machine holds only part.`}},{emoji:"⚖️",title:"The restaurant, part 4: promises and weak spots",explain:{what:"Consistency (everyone sees the latest data) and availability (the system always answers); functional (what it does) versus non-functional (how well) requirements; bottlenecks, trade-offs and single points of failure.",how:"You ask what the system must do and how well, then choose designs knowing each choice gains something and costs something, such as serving slightly stale cached data to stay fast and available.",why:"These words let you state requirements precisely and present decisions as trade-offs with costs, which is exactly what interviewers score."},body:`The last batch of words is about **what the system promises** and **where it's weak**:

| Term | What it is | In the restaurant |
|---|---|---|
| **Consistency** | Every reader sees the latest saved data | Every waiter quotes the same, current prices |
| **Availability** | The system answers, without errors, whenever asked | The restaurant is open when you arrive |
| **Functional requirement** | What the system must **do**: "users can upload a photo" | "We serve pasta" |
| **Non-functional requirement** | How **well**: how many users, how fast, how reliable, how fresh | "Plates out within 10 minutes, for 200 diners" |
| **Bottleneck** | The one part that limits the whole system | The single slow cashier 🐌 |
| **Trade-off** | A choice where gaining one thing costs another | Faster service vs fresher food |
| **Single point of failure** | One component whose death takes everything down | A restaurant with exactly one oven 🔥 |

**Consistency and availability often pull against each other.** Remember the cache's copies? If a cache serves a photo list that's 3 seconds old, you've chosen **speed and availability** over **perfect consistency**. Whether that's OK depends on the requirements:

| Data | Can it be a few seconds stale (out of date)? |
|---|---|
| A photo feed | Usually yes: nobody minds a 3-second delay |
| A bank balance | No: it must be exactly right |

That's why you must **ask** how fresh the data needs to be. The answer decides which trade-offs you're allowed to make. 🎯`,words:["consistency","availability","functional requirement","non-functional requirement","bottleneck","trade-off","single point of failure","stale"],quiz:{q:"For which data is it LEAST acceptable to be a few seconds stale?",options:["A photo feed","A count of likes","A bank balance"],answer:2,why:"A bank balance must be exactly right. A feed or like count being a few seconds behind usually bothers nobody, which lets you use caches freely there."}},{emoji:"📋",title:"The scorecard: four things being graded",explain:{what:"Design interviews are scored on four things: scoping, structure, depth and trade-offs.",how:"Scoping is clarifying what and how much before drawing; structure is connecting the right building blocks end to end; depth is reasoning through a probed part; trade-offs is stating the cost of each choice.",why:"None of these rewards copying a famous system, so there's no single right answer. Knowing the scorecard tells you what to spend each minute on."},body:`Interviewers aren't checking whether you've built Instagram. They have a **scorecard with four headings**, and every minute feeds one of them:

| # | Heading | The question behind it |
|---|---|---|
| 1 | **Scoping** | Did you find out what the system must do, and for how many people, **before** you started drawing? Asking good questions is itself scored. |
| 2 | **Structure** | Can you name the common building blocks (client, load balancer, servers, cache, database, queue...) and connect them so a request flows end to end and makes sense? |
| 3 | **Depth** | When the interviewer pokes one part (*"how do you make the IDs unique?"*, *"what if the cache dies?"*), can you **reason** it through rather than guess or recite? |
| 4 | **Trade-offs** | Do you present decisions as **choices with a cost** (*"I'll use a cache, which means some users may see data a few seconds old"*) rather than as the only possible way? |

Notice what's **not** on the list: *"matches the real Twitter"*. 🐦

**That's why there's no single right answer.** Two candidates can draw **different** designs and **both pass**, because both scoped the problem, structured it, went deep somewhere and named their trade-offs.

It's like a cooking exam judged on hygiene, timing, technique and explaining your choices: two cooks can make different dishes and both score top marks.

Keep these four headings in mind. The six-step routine coming up is built so that each step earns points on at least one of them. 🎯`,words:["scoping","structure","depth"],quiz:{q:"Two candidates draw different designs for the same prompt. Can both pass?",options:["No, only one design can be correct","Only if both match Instagram","Yes, if both scoped, structured, went deep somewhere and named trade-offs"],answer:2,why:"The scorecard grades scoping, structure, depth and trade-offs, not matching one answer. Different good designs can both earn full marks."}},{emoji:"🙅",title:"The two classic failures",explain:{what:"The two classic design-interview failures: too shallow (one server box and one database box) and too complex too early (heavy machinery for a tiny system).",how:"Shallow designs give the interviewer nothing to probe; over-engineered ones ignore the stated scale. Estimating first tells you the real size, and committing to a deep dive forces enough detail.",why:"Both failures show you can't match the solution to the problem, which is the core skill being tested. The framework's steps guard against each."},body:`**Failure 1: too shallow.** 🥱

\`\`\`text
[Server] ----- [Database]
\`\`\`

The candidate draws one box labelled "server", one labelled "database", connects them, and stops. There's **nothing for the interviewer to probe**, so no depth or trade-off points can be earned. It's the party plan that says "we'll have food".

**Failure 2: too complex too early.** 🤯

The candidate hears "photo app" and immediately draws a streaming platform, five kinds of database, data split into shards, and copies in every continent, for a product that turned out to have **a thousand users**.

This is **over-engineering**: adding machinery the requirements don't need. It shows you **can't match the solution to the problem**, which is exactly the skill being tested. The textbook example: adding a heavy **message-streaming system** (a tool such as **Kafka** that moves huge numbers of messages between parts of a system) for a thousand users. It's the 500-person hall for six friends.

Let's size it. A thousand users, each doing 10 things a day:

\`\`\`text
1,000 users x 10 actions = 10,000 actions a day
10,000 / 86,400 seconds   = about 0.1 requests per second
\`\`\`

**One request every ten seconds.** A single ordinary server handles that while barely noticing. 😄

**The six-step framework protects you from both failures:**
- the **requirements** and **estimates** steps stop you over-building (you'll know it's 1,000 users),
- the **high-level design** and **deep-dive** steps stop you staying shallow (you must draw the flow and go deep on one part).`,words:["over-engineering","message-streaming system","Kafka"],quiz:{q:"A design for 1,000 users includes a message-streaming platform and data split across continents. What failure is this?",options:["Too shallow","Too complex too early (over-engineering)","No failure: more is always safer"],answer:1,why:"1,000 users is about 0.1 requests per second. Heavy machinery for that shows you didn't match the solution to the scale."}},{emoji:"🗺️",title:"Six steps and a 40-minute budget",explain:{what:"A fixed six-step routine with a 40-minute budget: requirements 5, estimates 3, API 3, high-level design 12, deep dive 12, bottlenecks and trade-offs 5.",how:"Write the steps on the board at the start, move through them in order, glance at the clock at each boundary, and park off-topic questions for the right step. With more time, stretch the design and deep-dive steps.",why:"Each step earns a part of the scorecard, the plan stops you freezing or rambling, and parking lets you defer questions without losing credit."},body:`Treat a 40-minute design slot as a **budget**, like money you have to spend wisely. At the very start, write the six step names in a corner of the board:

\`\`\`text
+-------------------------------------------------------------+
|  1. Requirements ............ ~5 min   (what + how well)     |
|  2. Estimates ............... ~3 min   (how big)             |
|  3. API ..................... ~3 min   (the menu)            |
|  4. High-level design ....... ~12 min  (boxes and arrows)    |
|  5. Deep dive ............... ~12 min  (one hard part, deep) |
|  6. Bottlenecks/trade-offs .. ~5 min   (what breaks, costs)  |
+-------------------------------------------------------------+
   Parked for later: ______________________
\`\`\`

Check the sum: **5 + 3 + 3 + 12 + 12 + 5 = 40.** ✅

**Why write the plan on the board?**
1. Interviewers like seeing a plan: it shows you're organised.
2. It gives you a place to **park** topics: *"Good question, I'll come back to that in the deep dive"*, and write it under "Parked". You don't lose credit for the question; you've just scheduled it.
3. It tells **both** of you where you are, so the clock works for you.

**Which step earns which score?**

| Step | Mainly earns |
|---|---|
| 1. Requirements, 2. Estimates | Scoping |
| 3. API, 4. High-level design | Structure |
| 5. Deep dive | Depth |
| 6. Bottlenecks and trade-offs | Trade-offs |

**Longer interview?** If you have 45 or 60 minutes, stretch steps **4 and 5**. Never shrink step 1 to nothing: skipping scoping throws away a quarter of the scorecard. ⏰`,words:["park"],quiz:{q:"The interviewer asks about failure handling during your requirements step. Best response?",options:["Say it's a great question, park it for the deep dive or trade-offs, and note it on the board","Abandon the plan and answer for ten minutes","Ignore the question"],answer:0,why:"Parking it shows you heard it and have a place for it, while keeping your scoping step on track. You'll still earn the credit later."}},{emoji:"📝",title:"Step 1: requirements (about 5 minutes)",explain:{what:"Step 1 is gathering functional requirements (what it does) and non-functional ones (scale, speed, freshness) by asking, not assuming.",how:"List the core features and ask which are in scope; then ask about number of users, the read-to-write ratio and how stale data may be. Write down the answers.",why:"Each answer later justifies a component (a cache for read-heavy traffic, relaxed consistency if delay is fine), and asking is itself part of the scoping score."},body:`Split requirements into the two kinds you met in the restaurant:

**Functional** (what it does):
> *"Users upload photos, follow other users, and see a feed of photos from people they follow."*

**Non-functional** (how well):
> *"About 10 million daily users, the feed should load in under half a second, and it's fine if a new photo takes a few seconds to show up for followers."*

**Ask; don't assume.** Useful questions:

| Question | Why it matters later |
|---|---|
| How many users? | Decides one machine or thousands |
| Do people **read** far more than they **write**? | A **read-heavy** system (lots of viewing, little uploading) benefits hugely from caches |
| Which features are in scope, and which can we skip? | Stops you designing messaging nobody asked for |
| Must it be correct to the second, or is slightly stale data fine? | Decides whether caches and copies are allowed |

The **read-to-write ratio** compares how often data is read with how often it's written. A photo app might be **100 reads : 1 write**: a hundred feed views for every upload.

Every answer becomes a **reason** for a later box on your diagram:

\`\`\`text
"read-heavy"              ->  justifies a cache
"a few seconds' delay OK" ->  you can favour availability over perfect consistency
"10 million users"        ->  several servers behind a load balancer
"skip messages and video" ->  two whole sub-systems you don't have to draw
\`\`\`

That's why scoping comes first: it hands you the justifications for everything else. 🔑`,words:["read-heavy","read-to-write ratio"],quiz:{q:'The interviewer says "browsing is far more common than uploading". What does that suggest for the design?',options:["The system is read-heavy, so a cache will help a lot","You need more upload servers than anything else","Nothing useful"],answer:0,why:"Many reads per write means the same data is fetched again and again, which is exactly what a cache speeds up."}},{emoji:"🧮",title:"Step 2: estimates (about 3 minutes)",explain:{what:"Step 2 is quick, heavily rounded arithmetic about scale, such as requests per second and storage.",how:"Multiply users by actions per day, divide by 86,400 seconds, and round. Use the read-to-write ratio to split reads from writes.",why:"The rough size tells you whether one machine or many are needed, which stops both over-engineering and under-building, and shows where the pressure (usually reads) really is."},body:`Do rough **back-of-the-envelope** arithmetic (quick sums you could do on the back of an envelope) about scale: requests per second, storage per year. The point is to learn whether you're building for **one machine or a thousand**.

**Example:** 10 million daily users, each loading their feed 5 times a day.

\`\`\`text
Step 1: feed loads per day   = 10,000,000 x 5 = 50,000,000
Step 2: seconds in a day     = 24 x 60 x 60   = 86,400
Step 3: loads per second     = 50,000,000 / 86,400 = about 579
Round it:                      about 580 requests per second (average)
\`\`\`

**Round heavily.** Nobody cares whether it's 579 or 600. They care that you know it's **hundreds**, not tens or millions.

How the answer changes your design:

| Requests per second | What it suggests |
|---|---|
| About 0.1 (1,000 users) | One modest server and one database is plenty |
| About 580 (10 million users) | Several servers behind a load balancer, plus a cache |
| About 500,000 | Many servers, heavy caching, data split into shards |

And with a 100 : 1 read-to-write ratio, uploads are about **580 / 100 ≈ 6 per second**. So reads, not uploads, are the main pressure. That tells you where to put your effort.

**Why only 3 minutes?** Estimates are a **compass**, not a calculation contest. You just need to know which row of that table you're in. 🧭`,words:["back-of-the-envelope","average"],quiz:{q:"1 million users each load the feed 10 times a day. Roughly how many requests per second is that on average?",options:["About 12","About 10,000","About 116"],answer:2,why:"1,000,000 × 10 = 10,000,000 a day. 10,000,000 ÷ 86,400 ≈ 116 per second. Hundreds-ish: a few servers, not a giant fleet."}},{emoji:"🍴",title:"Step 3: the API (about 3 minutes)",explain:{what:"Step 3 is writing two to four API requests with their inputs and outputs, such as upload_photo(image, caption) returning a photo ID.",how:"List the core actions from your agreed scope as named requests, each with what goes in and what comes back, leaving out implementation details.",why:"It makes the vague prompt concrete, checks you're staying in scope, and gives the high-level design a set of requests to walk through the diagram."},body:`Write **two to four requests** the system accepts, with their inputs and outputs. This is writing the menu before you build the kitchen. 📜

For the photo app:

\`\`\`text
upload_photo(image, caption)   ->  photo_id
get_feed(user, page)           ->  list of photos (newest first)
follow(user, other_user)       ->  ok
like(user, photo_id)           ->  ok          (nice to have)
\`\`\`

Read the first line as: *"a request called upload_photo, which takes an image and a caption, and gives back the new photo's ID"*. An **ID** (identifier) is a unique label, like a ticket number, so the system can find that exact photo later.

\`page\` in \`get_feed\` means the feed comes in **pages**, say 20 photos at a time, rather than everything at once. Scrolling down asks for page 2.

**Why bother, if it only takes 3 minutes?**

1. **It forces you to be concrete** about what the system actually does. "Photo app" is vague; four named requests are not.
2. **It checks your scope.** If messaging was agreed as out of scope, there's no \`send_message\` on the menu. If you find yourself writing one, you've drifted.
3. **It gives step 4 its storyline.** In the high-level design you'll walk **each of these requests** through your boxes and arrows. No API, no story to tell.

Notice what's **not** here: database tables, programming languages, specific tools. The API is the **promise to the client**, separate from how you'll keep it. 🤝`,words:["ID","page"],quiz:{q:"Messaging was agreed as out of scope. You're about to write `send_message(...)` in your API. What does that tell you?",options:["You've drifted outside the agreed scope","You've found a great extra feature","The API step is optional"],answer:0,why:"The API should match the agreed scope. Writing an out-of-scope request means you're about to spend time the interviewer didn't ask for."}},{emoji:"📐",title:"Step 4: the high-level design (about 12 minutes)",explain:{what:"Step 4 is drawing the main boxes and arrows and walking each API request through them out loud.",how:"Draw client, load balancer, app servers, cache, database, file storage and CDN as needed; then trace each request (like get_feed and upload_photo) step by step along the arrows.",why:"Walking requests proves the design actually works end to end, which is what structure is scored on, and tying each box to a requirement avoids both shallow and bloated designs."},body:`Draw the main boxes and arrows, then **walk one request through the drawing, out loud, for each API call**. This is where **structure** is scored.

A first diagram for the photo app:

\`\`\`text
 [Client] --> [Load balancer] --> [App servers] --> [Cache] --> [Database]
                                        |
                                        +--> [Photo file storage] --> [CDN] --> [Client]
\`\`\`

**Photo file storage** is a service built for storing large files like images cheaply. **App servers** are the servers running the app's own logic.

**Walk \`get_feed\` through it:**
1. The client sends \`get_feed(user, page)\`.
2. The load balancer hands it to the least busy app server.
3. The app server asks the **cache** for this user's feed. Found? Skip to step 5.
4. Not found: it asks the **database**, then saves a copy in the cache for next time.
5. The response lists photo IDs with links; the client fetches the **images themselves** from the **CDN**, close to the user.

**Walk \`upload_photo\`:**
1. Client → load balancer → app server.
2. The server saves the image in photo file storage and the caption and details in the database.
3. It returns the new \`photo_id\`.

**Why walk the requests aloud?** Because a diagram can *look* complete while a request has no path through it. Walking each one proves every arrow is needed and nothing is missing.

And each box should trace back to a requirement: the **cache** because the system is read-heavy; the **load balancer** because 580 requests per second need several servers; the **CDN** because images are big and users are everywhere. No box without a reason. 🧱`,words:["photo file storage","app server"],quiz:{q:"While walking `get_feed`, the cache doesn't have the user's feed. What happens next?",options:["The request fails","The server reads the database and saves a copy in the cache for next time","The CDN builds the feed"],answer:1,why:"A cache miss falls back to the database, and storing the result in the cache makes the next request fast."}},{emoji:"🔬",title:"Steps 5 and 6: deep dive, then what breaks",explain:{what:"Step 5 is going deep on one hard part with several options and their costs; step 6 is naming single points of failure, what breaks at ten times the traffic, and what you kept simple.",how:"In the deep dive, present at least two options with costs, pick one, offer the interviewer the choice of where to go next, and keep to about 12 minutes. Then walk the diagram for weak points and deliberate simplifications.",why:"Depth and trade-offs are half the scorecard. Options with costs show reasoning instead of recall, and naming your own weak spots shows real understanding."},body:`**Step 5: deep dive (about 12 minutes).** Pick the **hardest part**, or **let the interviewer pick**, and go properly deep. Typical deep dives:
- how IDs are made unique,
- how to handle one **very popular user** (a celebrity whose photo must reach millions of followers),
- what happens when a component fails.

This is where **depth** is scored. The recipe:
1. **Give at least two options**, each with its **cost**.
2. **Choose one** and say why it fits *these* requirements.
3. **Let the interviewer steer**: *"Want me to go deeper on that, or on something else?"* They often have a specific area in mind.
4. **Watch the clock**: about 12 minutes, then move on.

**Step 6: bottlenecks and trade-offs (about 5 minutes).** Walk your diagram and name:

| Question | Photo-app example |
|---|---|
| Any **single points of failure**? | "If we had one database with no replica, losing it loses everything; so I'd add a replica." |
| What breaks first at **ten times the traffic**? | "Walking left to right, the database gives out first on feed reads, so I'd lean harder on the cache." |
| What did I **deliberately keep simple**? | "I didn't split the data into shards; at 10 million users one large database with replicas is enough for now." |

This is where **trade-off** credit is often won. And here's a secret: **pointing out your own design's weakest point before the interviewer does** is one of the strongest signals you can send. It shows you understand the design, not just drew it. 💪`,words:["deep dive"],quiz:{q:"In the deep dive, what's the strongest way to answer a hard question?",options:["Lay out two or more options with their costs, pick one for these requirements, and offer to go deeper","Give the first answer that comes to mind, confidently","Say there's only one correct way"],answer:0,why:'Options with costs show reasoning, and choosing for the stated requirements shows judgement. "Only one way" loses trade-off credit.'}},{emoji:"✋",title:"Why you refuse to draw for the first five minutes",explain:{what:"The habit of clarifying scope, and writing it on the board, before drawing anything.",how:"Spend the first few minutes asking about features, users, read-to-write ratio and freshness; say out loud why you're not drawing yet; then write the agreed scope as a short list.",why:"Scoping is a quarter of the score, the same prompt can mean very different systems, and agreed numbers stop over-engineering. The written scope becomes a contract you can point back to."},body:`The most important habit in this lesson: **don't draw anything until you've clarified the scope.** Three reasons:

**1. Scoping is literally one of the four graded items.** Skip it, and you've given up a **quarter** of the scorecard before starting.

**2. Drawing first risks solving the wrong problem.** "Photo-sharing app" could mean:

| Version A | Version B |
|---|---|
| Private albums shared with family | A public feed with celebrities who have millions of followers |
| Hundreds of viewers per photo | Millions of viewers per photo |
| Privacy is the hard part | Spreading one post to millions fast is the hard part |

Very different systems. A design for one is **wrong** for the other.

**3. Drawing first risks over-engineering.** Without numbers, you have no reason to leave anything out, so beginners add everything. With an agreed *"about 10,000 users"*, you can confidently say *"one database is enough"*, which is a **perfectly good answer**.

**Then write the agreed scope on the board** in a short list. That list is your **contract** 📜: later, if they ask about a feature you agreed to skip, you can point to it.

What about the awkward silence while you ask? Fill it with words that **are** graded:

> *"Before I draw, I'd like to agree scope, so I don't design the wrong thing."*

That sentence turns silence into scoping points. 🎯`,words:["contract"],quiz:{q:'Why can "one database is enough" be a perfectly good answer?',options:["It never is; more is always better","Because interviewers prefer short answers","When the agreed scale is small, like 10,000 users, matching the solution to the problem is exactly what's being tested"],answer:2,why:"With agreed numbers, a simple design is a sign of judgement, not laziness. Over-building for a small scale is the failure."}},{emoji:"🎬",title:"Worked example: the first five minutes",explain:{what:"An annotated transcript of the first minutes of a design interview for a photo-sharing app.",how:"The candidate explains why they won't draw yet, lists assumed features and asks what's in scope, then asks about daily users, browsing versus uploading, and how fresh the feed must be, linking each answer to a design consequence.",why:"It shows scoping done well in practice: short, purposeful questions whose answers become the reasons for later design choices."},body:`An annotated sample for *"design a photo-sharing app"*. Commentary explains why each move works.

**Minute 0.**
> **Interviewer:** Design a photo-sharing app.
> **You:** Sure. Before I draw anything, I'd like to pin down what we're building and for how many people, so I don't design the wrong thing. I'll also jot my plan in the corner so we can both see where we are.

💬 *You say **why** you're not drawing yet: a signal you know scoping is graded. The plan gives you a place to park topics.*

**Minute 1.**
> **You:** Functionally, I'm assuming users can upload a photo with a caption, follow other users, and see a feed of recent photos from people they follow. Are comments, likes, direct messages or video in scope?
> **Interviewer:** Skip messages and video. Likes are nice to have.

💬 *Functional requirements first, as a short list. Asking what's in scope prevents designing messaging for twenty minutes when nobody asked.*

**Minute 2.**
> **You:** Now the non-functional side. Roughly how many daily users? And do people mostly browse, or mostly upload?
> **Interviewer:** Say 10 million daily users. Browsing is far more common.
> **You:** So a read-heavy system; I'll guess around 100 feed views for every upload. How quickly must a new photo appear for followers?
> **Interviewer:** A few seconds' delay is fine.
> **You:** Great, that means slightly stale data is acceptable for the feed, which opens up caching. And the feed itself should load quickly, say under half a second?

💬 *Users, read-to-write ratio and freshness. Each answer will later **justify a component**: read-heavy justifies a cache; "a few seconds is fine" means you can favour availability over perfect consistency.*

Count the questions: about **five**, in about **two minutes**. Not an interrogation, just enough to know what you're building. ⏱️`,quiz:{q:'Why did the candidate ask "how quickly must a new photo appear for followers?"',options:["To fill time","Because the answer decides whether slightly stale data, and so caching, is acceptable","Because uploads must be instant"],answer:1,why:"Freshness is a non-functional requirement that decides how much the design may rely on cached copies."}},{emoji:"📌",title:"Worked example: the scope contract on the board",explain:{what:"The written scope the candidate puts on the board at minute 4, and what each line does later.",how:"List what's in and out, the scale and read-to-write ratio, the latency and freshness targets, the six-step plan and a parked-topics line.",why:"The board becomes a contract: it justifies every later component, protects you from drifting out of scope, and makes your organisation visible to the interviewer."},body:`**Minute 4.** The candidate writes on the board:

\`\`\`text
SCOPE (agreed)
  In:  upload photo + caption, follow, home feed, likes (nice to have)
  Out: messages, video
  Scale: 10M daily users, ~100 reads : 1 write
  Feed < 500 ms, new photo visible within seconds (staleness OK)
PLAN: Req | Est | API | High-level | Deep dive | Trade-offs
Parked: ______
\`\`\`

💬 *This is the contract. Four minutes spent, scoping points earned.*

Let's decode why each line earns its place:

| Line | What it does for you later |
|---|---|
| **In** | Defines exactly what you'll design, so you don't wander |
| **Out** | Lets you say "we agreed to skip that" if asked about video |
| **Scale** | Feeds your estimates (about 580 requests per second) |
| **~100 reads : 1 write** | Justifies the cache |
| **Feed < 500 ms** | A latency target your design must meet; the cache and CDN help |
| **Staleness OK** | Permits copies and caches: availability over perfect consistency |
| **PLAN** | Shows organisation; tells both of you where you are |
| **Parked** | A home for "great question, later" topics |

Compare with a candidate who started drawing at minute 0. By minute 4 they might have a nice diagram, but they **can't justify** a single box, they might be designing video nobody asked for, and they've earned **no scoping credit**. 🙃

Four minutes of questions buys you justifications for the next thirty-six.`,quiz:{q:'Twenty minutes later the interviewer asks, "How would you handle video?" What can you do?',options:["Point to the agreed scope (video was out), then briefly say what you'd add if it came back in","Panic and redesign everything","Pretend video was always included"],answer:0,why:"The written scope is your contract. Pointing to it is fair, and a one-line note on how you'd extend shows flexibility."}},{emoji:"🆔",title:"Worked example: the deep-dive moment",explain:{what:"The deep-dive moment of the worked example: a question about unique IDs answered with three options and their costs, then a clock check at minute 35.",how:"Name the moment as the deep dive, lay out options (database counter, random 128-bit, time plus machine plus counter), state each one's gain and cost, choose one, offer the interviewer the steering wheel, and later signal the remaining time.",why:"This is exactly where depth is scored, and handling the time budget out loud makes sure you still reach the trade-offs at the end."},body:`**Minute 25.** The high-level diagram is done. Then:

> **Interviewer:** How do you make sure every photo gets a unique ID?
> **You:** Good, that's a natural deep dive, and we're right on time for it. I see three options. One: let the database hand out increasing numbers 1, 2, 3. Simple and unique, but every upload must ask that one database, so it can become a bottleneck, and the IDs reveal how many photos we have. Two: each server generates a random 128-bit ID. No coordination at all, but IDs are long and not sorted by time. Three: combine the current time, a machine number and a per-machine counter into one 64-bit number. Unique without coordination, and roughly sorted by time, which helps the feed. I'd pick option three. Would you like me to go deeper on that, or on something else like the feed?
> **Interviewer:** That's enough on IDs. Tell me about the feed for a user who follows 2,000 people.

A **bit** is the smallest unit of computer data: a single 0 or 1. A 64-bit number is made of 64 of them; a 128-bit one of 128 (so it's longer).

| Option | Gain | Cost |
|---|---|---|
| Database counter | Simple, unique | One database for every upload (bottleneck); reveals photo count |
| Random 128-bit | No coordination | Long IDs; not time-sorted |
| Time + machine + counter, 64-bit | No coordination; roughly time-sorted | A little more to build |

💬 *Three things happened. You **recognised** this as the deep-dive step and said so. You **reasoned through several options, each with its cost**, instead of blurting one. And you **offered the interviewer the steering wheel**, because they often have a specific area to probe (here: the feed).*

**Minute 35.** You glance at the clock:
> **You:** We've got about five minutes, so I'll wrap the feed deep dive in one sentence and then cover the weak points and trade-offs.

💬 *Signalling what's left shows you're **running** the clock, not being run by it. Without this, many candidates spend all their time on one detail and never reach the trade-offs.* ⏰`,words:["bit"],quiz:{q:"Why might option one (the database hands out 1, 2, 3) be a poor fit at 10 million users?",options:["Every upload must ask one database, making it a bottleneck, and the IDs reveal how many photos exist","Numbers can't be unique","It's too slow to count"],answer:0,why:"A single counter means every upload goes through one place, which limits the whole system and leaks a business number."}},{emoji:"🐍",title:"A tiny planner in code",explain:{what:"A short Python function that prints when each of the six steps should end for an interview of any length.",how:"It adds up the planned minutes (40), works out a stretch factor for the real length, then runs through the steps, adding each scaled duration to a clock and printing the end time.",why:"Practising against real end times builds the habit of checking the clock at each step boundary, so you reach the deep dive and trade-offs."},body:'Practise with a real clock. This short **Python** program (Python is a popular programming language) prints the minute at which each step should end, for any interview length:\n\n```python\nSTEPS = [("Requirements", 5), ("Estimates", 3), ("API", 3),\n         ("High-level design", 12), ("Deep dive", 12), ("Trade-offs", 5)]\n\ndef plan(total_minutes):\n    base = sum(minutes for _, minutes in STEPS)\n    scale = total_minutes / base\n    clock = 0.0\n    for name, minutes in STEPS:\n        clock += minutes * scale\n        print(f"{name:<18} ends at minute {clock:4.1f}")\n\nplan(40)\n```\n\nLine by line:\n- `STEPS` is a **list** (an ordered collection in square brackets) of **pairs**: each pair is a step name and its minutes out of 40. A list keeps the order fixed.\n- **`def`** creates a **function** (a reusable recipe) called `plan`, taking the real interview length.\n- **`sum(...)`** adds up all the planned minutes: 40. `minutes for _, minutes in STEPS` goes through each pair; the **underscore** `_` means *"I don\'t need this value"* (the name).\n- `scale = total_minutes / base`: how much to stretch or shrink. For 60 minutes, 60 ÷ 40 = **1.5**.\n- `clock = 0.0` starts a running total.\n- The **for loop** goes through each step; **`+=`** means *"add to the running total"*; then **`print`** shows when that step ends. The **f-string** `f"..."` fills values into text: `{name:<18}` pads the name to 18 characters so the columns line up, and `{clock:4.1f}` shows one decimal place.\n\nOutput for 40 minutes, and for 60:\n\n```text\nplan(40):                                plan(60):\nRequirements       ends at minute  5.0   Requirements       ends at minute  7.5\nEstimates          ends at minute  8.0   Estimates          ends at minute 12.0\nAPI                ends at minute 11.0   API                ends at minute 16.5\nHigh-level design  ends at minute 23.0   High-level design  ends at minute 34.5\nDeep dive          ends at minute 35.0   Deep dive          ends at minute 52.5\nTrade-offs         ends at minute 40.0   Trade-offs         ends at minute 60.0\n```\n\nThe code stretches every step evenly; in a real longer interview, give most of the extra time to the high-level design and deep dive. In a **mock interview** (a practice run), write the end times on a sticky note. 📝',words:["Python","list","def","function","sum","underscore","for loop","+=","print","f-string","mock interview"],quiz:{q:"For a 60-minute interview, when should the deep dive end according to `plan(60)`?",options:["Minute 35.0","Minute 60.0","Minute 52.5"],answer:2,why:"Scale is 60 ÷ 40 = 1.5. Cumulative minutes to the end of the deep dive are 35, and 35 × 1.5 = 52.5."}},{emoji:"🐦",title:"Why memorising the Twitter design fails",explain:{what:"Why memorising a famous system's design fails a design interview: it scores poorly on all four graded items.",how:`Check the memorised design against scoping (skipped), structure (doesn't adapt to the stated scale), depth (no reasoning behind "they used it") and trade-offs (presents one way as the only way). Study the reasons behind designs instead.`,why:"Interviewers grade how you think about this prompt, not recall. Reasons can be re-applied to new requirements; memorised diagrams can't."},body:`A friend says: *"Just memorise the Twitter **architecture** (the arrangement of its parts) and replay it."* Tempting! Let's check it against the scorecard:

| Scored item | What the memorised design does |
|---|---|
| **Scoping** | Skips it, because you already "know" the answer. Points lost at once. |
| **Structure** | Was built for **hundreds of millions** of users. If your prompt has ten thousand, you're over-engineering; if it has unusual needs, it doesn't fit. **A memorised design doesn't adapt** to the requirements and scale in front of you. |
| **Depth** | When asked *"why that component?"*, you can only say *"because that's what they used"*. That isn't reasoning. |
| **Trade-offs** | Presenting one design as **the** answer presents choices as the only way, which loses trade-off credit. There's **no single right answer** to recall. |

**0 out of 4.** 😬

And the two classic failures are waiting either side:
- Recite a scaled-down version badly → **too shallow** (one server, one database).
- Recite the full thing for a small prompt → **too complex too early** (a message-streaming system like Kafka for a thousand users).

**What to study instead:** the **reasons** behind real designs. Not "Twitter uses X", but "*because* reads massively outnumber writes, they precompute feeds; *the cost* is extra storage and work on every post". Reasons travel to new prompts; recitations don't. 🧳

It's the difference between memorising one recipe and understanding why bread rises: only the second lets you bake something new.`,words:["architecture"],quiz:{q:'Why does presenting a memorised design as "the answer" lose trade-off credit?',options:["Because it presents choices as the only way, with no costs named","Because memorised designs are always wrong","Because interviewers dislike Twitter"],answer:0,why:"Trade-off credit comes from saying what each choice gains and costs. Treating one design as the only answer skips that entirely."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Drawing in the first minute.** It happens because silence feels awkward and drawing feels productive. **Fix:** say *"Let me clarify scope first"*, which fills the silence with something graded.
2. **Asking no non-functional questions.** Beginners ask what features exist but not how many users or how fresh data must be. **Fix:** always ask about scale, the read-to-write ratio and acceptable staleness.
3. **Spending 20 minutes on one box.** It happens when a detail is interesting. **Fix:** glance at the clock at each step boundary and say what's left.
4. **Ignoring the interviewer's hints.** If they ask about a component, that's usually where they want the deep dive. **Fix:** follow them rather than your own plan.
5. **Naming technologies without reasons.** *"Kafka, Redis, Cassandra"* (names of popular tools: a message-streaming system, a fast in-memory store, a database) is a shopping list, not a design. **Fix:** anchor every component to a requirement: *"because the feed must load in under half a second, I'm caching it in memory."*
6. **Going silent or bluffing.** Silence reads as being stuck. **Fix:** narrate while you draw. If you don't know a technology, reason from the **access pattern** (how the data is looked up): *"lookups are always by one key, so a fast **key-value store** (a store that finds a value from its label, like a coat-check ticket) fits."*
7. **Never naming a weakness.** Candidates fear it looks bad. **Fix:** point out your design's weakest point before the interviewer does. It's one of the strongest signals you can send.`,words:["access pattern","key-value store"],quiz:{q:"You don't know a specific database product the interviewer mentions. Best move?",options:["Bluff confidently",'Reason from the access pattern, e.g. "lookups are always by one key, so a key-value store fits"',"Go silent until they move on"],answer:1,why:"Reasoning from how the data is used shows understanding without pretending. Bluffing and silence both hurt."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Open every design question the same way:**
1. Restate the prompt in your own words.
2. Ask **three to five** clarifying questions: features in scope, number of users, read-to-write ratio, acceptable staleness.
3. Write the agreed scope and the six step names on the board.

**Useful phrases to have ready:**

| Situation | Phrase |
|---|---|
| Start | "Before I draw, I'd like to agree scope." |
| A question that belongs later | "I'll park that for the deep dive." |
| Running behind | "We have about ten minutes left, so I'll move to trade-offs." |
| Entering the deep dive | "Which part would you like me to go deeper on?" |

**Follow-ups to expect, and how to answer:**

| They ask | You do |
|---|---|
| "Why did you pick that over the alternative?" | Give the **cost of each** option |
| "What happens at ten times the traffic?" | Walk your diagram left to right and say which box gives out first |
| "What would you do differently with more time?" | Name the part you kept simple **on purpose** |
| "Which part do you want to go deeper on?" | Have a candidate ready, but offer them the choice |

**If you fall behind** (say minute 30 of 40, still on the high-level design):

> *"I'm conscious of time, so let me summarise the high-level design in one pass, then spend about seven minutes on the deep dive. Which part would you most like me to go deep on?"*

You compress, **protect the deep dive** (depth) and the **final trade-offs** (trade-off credit), and hand them the choice. ⏰`,quiz:{q:"You're at minute 30 of 40, still drawing the high-level design. What should you do?",options:["Summarise the design in one pass, then move to a shortened deep dive and trade-offs, offering the interviewer the choice of topic","Keep drawing until it's perfect","Skip straight to the end"],answer:0,why:"Compress what you're on and protect the steps that earn depth and trade-off credit. Perfecting the diagram would cost you two scorecard headings."}},{emoji:"🏁",title:"Recap: the 40-minute design framework",body:`You can now open any design prompt calmly:

- 🎉 A design interview is **"plan a party" for software**: a vague prompt, no single right answer, and you turn it into a concrete plan.
- 📋 It grades **four things**: **scoping**, **structure**, **depth** and **trade-offs**.
- ✋ **Clarify before drawing.** Split requirements into **functional** (what it does) and **non-functional** (scale, speed, availability vs consistency). Ask about users, the **read-to-write ratio** and which features are in scope.
- 📌 **Write the agreed scope and the step plan on the board**: a contract, and a place to **park** questions without losing credit.
- 🗺️ **Six steps, 40 minutes: 5 / 3 / 3 / 12 / 12 / 5** (requirements, estimates, API, high-level design, deep dive, bottlenecks and trade-offs).
- 🔬 The **deep dive** is where depth is scored: give **several options with costs**, let the **interviewer steer**, and keep to about 12 minutes.
- ⏰ **Watch the clock** and say what remains, so you reach the trade-offs.
- 🐦 **Memorised designs fail**: they skip scoping, don't adapt to the scale, can't explain "why", and present one way as the only way.
- 🙅 Avoid both classic failures: **too shallow** (one server and one database) and **too complex too early** (heavy machinery for a thousand users).

Next up: the **✅ Check** step. Talk it through in your own words and see what you nailed. You've got this! 🎉`,quiz:{q:"Last one! Which time split matches the framework?",options:["Requirements 5, estimates 3, API 3, high-level 12, deep dive 12, trade-offs 5","High-level 30, everything else 10","Requirements 0, deep dive 40"],answer:0,why:"5 + 3 + 3 + 12 + 12 + 5 = 40. Skipping requirements throws away scoping; spending everything on one step loses the others."}}],glossary:[{term:"system design interview",meaning:'An interview where you turn a vague request like "design a photo app" into a plan of software pieces, with no code to write.'},{term:"system",meaning:"All the software pieces that work together to run an app."},{term:"prompt",meaning:"The short, deliberately vague question an interviewer starts a design interview with."},{term:"application programming interface",meaning:"The full name behind API: an agreed list of requests one program can make to another."},{term:"caching",meaning:"Using a cache: keeping fast copies of popular data to avoid slower lookups."},{term:"client",meaning:"The program the user touches, such as a phone app or web browser."},{term:"server",meaning:"A program, and the machine running it, that waits for requests and answers them."},{term:"request",meaning:"One message from a client to a server asking for something."},{term:"response",meaning:"The server's answer to a request."},{term:"API",meaning:"Short for application programming interface: the list of requests a server accepts, with their inputs and outputs. Like a menu."},{term:"database",meaning:"A program that stores data permanently and finds it again later."},{term:"latency",meaning:"How long one request takes to get its answer."},{term:"millisecond",meaning:"One thousandth of a second, written ms."},{term:"throughput",meaning:"How many requests a system finishes per second."},{term:"QPS (queries per second)",meaning:"Throughput counted as the number of requests handled each second."},{term:"cache",meaning:"A small, very fast store holding copies of popular data so requests can skip the slower database."},{term:"CDN",meaning:"Short for content delivery network: servers around the world that keep copies of files like images close to users."},{term:"load balancer",meaning:"A component that receives every request and hands it to one of several identical servers."},{term:"replica",meaning:"A full copy of a database on another machine, used to share reads and survive a failure."},{term:"shard",meaning:"One slice of a data set when the data is split across several machines."},{term:"queue",meaning:"A waiting line of tasks: one part adds tasks and another does them later."},{term:"consistency",meaning:"Every reader sees the latest saved data."},{term:"availability",meaning:"The system answers, without errors, whenever it is asked."},{term:"functional requirement",meaning:'Something the system must do, such as "users can upload a photo".'},{term:"non-functional requirement",meaning:"How well the system must work: how many users, how fast, how reliable, how fresh."},{term:"bottleneck",meaning:"The one part that limits the whole system, like a single slow cashier."},{term:"trade-off",meaning:"A choice where gaining one thing costs another, such as speed versus freshness."},{term:"single point of failure",meaning:"One component whose failure takes the whole system down."},{term:"stale",meaning:"Slightly out of date, such as a cached copy a few seconds old."},{term:"scoping",meaning:"Finding out what a system must do and for how many people before designing it."},{term:"structure",meaning:"Choosing the building blocks of a design and connecting them so requests flow end to end."},{term:"depth",meaning:"Reasoning a probed part of a design through in detail, with options and costs."},{term:"over-engineering",meaning:"Adding machinery the requirements do not need."},{term:"message-streaming system",meaning:"A heavy-duty tool for moving huge numbers of messages between parts of a system."},{term:"Kafka",meaning:"The name of a popular message-streaming system."},{term:"park",meaning:"To note a question on the board to answer at a later step, so it is not lost."},{term:"read-heavy",meaning:"Describes a system where data is read far more often than it is written."},{term:"read-to-write ratio",meaning:"How often data is read compared with how often it is written, such as 100 reads to 1 write."},{term:"back-of-the-envelope",meaning:"Quick, heavily rounded arithmetic to get the rough size of something."},{term:"average",meaning:"The total divided by the number of items, here requests per day spread evenly over the seconds."},{term:"ID",meaning:"Short for identifier: a unique label, like a ticket number, used to find one exact item."},{term:"page",meaning:"One chunk of a long list, such as 20 photos at a time."},{term:"photo file storage",meaning:"A service built for storing large files like images cheaply."},{term:"app server",meaning:"A server running the app's own logic, such as building a user's feed."},{term:"deep dive",meaning:"The part of a design interview where you go into one hard component in detail."},{term:"contract",meaning:"Here, the agreed scope written on the board, which both sides can point back to."},{term:"bit",meaning:"The smallest unit of computer data: a single 0 or 1. A 64-bit number is made of 64 of them."},{term:"Python",meaning:"A popular programming language whose instructions read almost like English."},{term:"list",meaning:"An ordered collection of items in square brackets."},{term:"def",meaning:"Python word that starts a new function."},{term:"function",meaning:"A named, reusable chunk of code that takes inputs and does a job."},{term:"sum",meaning:"Python tool that adds up a series of numbers."},{term:"underscore",meaning:"The _ symbol, used in Python as a name for a value you do not need."},{term:"for loop",meaning:"Code that repeats the same steps once for each item in a list."},{term:"+=",meaning:'Means "add this to the running total": clock += 5 adds 5 to clock.'},{term:"print",meaning:"Python's instruction to show something on the screen."},{term:"f-string",meaning:"Python text starting with f that fills values into the text inside curly brackets."},{term:"mock interview",meaning:"A practice interview run like the real thing."},{term:"architecture",meaning:"The arrangement of a system's parts and how they connect."},{term:"access pattern",meaning:"How data is looked up and used, such as always by one label."},{term:"key-value store",meaning:"A store that finds a value from its label, like a coat-check ticket."}]};export{e as default};
