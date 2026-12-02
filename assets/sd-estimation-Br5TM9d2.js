const e={id:"sd-estimation",unitId:"system-design-fundamentals",order:3,title:"Back-of-envelope estimation and the numbers to memorise",summary:"Back-of-envelope estimation is rough arithmetic that tells you whether a system needs one machine or a thousand. You go from users to requests per second, from writes to storage, and from response size to bandwidth, rounding at every step and designing for peak traffic. A dozen memorised numbers about speed and capacity turn those results into design decisions in about three minutes.",keyPoints:["Requests per second = users x actions per user per day / 86,400 seconds; round 86,400 up to 100,000 for quick mental maths.","Peak traffic is about 2 to 5 times the average; always design for peak.","Storage = writes per day x bytes per record x days kept.","Latency ladder: memory ~100 ns, SSD read ~100 microseconds, disk seek ~10 ms, same-data-centre round trip ~0.5 ms, cross-ocean ~150 ms; memory is about 1,000x faster than SSD and 100,000x faster than disk.","Put the hot data set in an in-memory cache, and size the cache with the 80/20 rule rather than caching everything.","Rough single-machine ceilings: a relational database does low thousands of writes per second; one Redis node around 100,000 operations per second.","The goal is the right power of ten, not precision; state assumptions, offer to adjust them, and tie every number to a design decision."],body:"",resources:[{title:"System Design Primer: Powers of two table",url:"https://github.com/donnemartin/system-design-primer#powers-of-two-table",type:"article",free:!0},{title:"System Design Primer: Latency numbers every programmer should know",url:"https://github.com/donnemartin/system-design-primer#latency-numbers-every-programmer-should-know",type:"article",free:!0},{title:"Hello Interview: Core concepts",url:"https://www.hellointerview.com/learn/system-design/in-a-hurry/core-concepts",type:"article",free:!0}],video:{youtubeId:"UC5xf8FbdJc",title:"Back-Of-The-Envelope Estimation / Capacity Planning",channel:"ByteByteGo"},check:[{q:"A service has 50 million daily active users who each make 20 requests a day. Walk through the arithmetic aloud to a peak requests-per-second figure and say what that number decides.",rubric:["Requests per day is 50M x 20 = 1 billion","Divide by about 100,000 seconds per day to get roughly 10,000 requests per second","Multiply by 2 to 5 for peak, giving 20k to 50k per second, and design for peak","Conclude it needs more than one server and database, so caching, replicas and probably sharding are justified"]},{q:"Why does the lesson say memory is a thousand times faster than SSD and a hundred thousand times faster than disk, and how does that change where you put a hot data set?",rubric:["Approximate latencies: memory ~100 ns, SSD read ~100 us, disk seek ~10 ms","Hot or frequently read data belongs in an in-memory cache, not on disk","Network round trips (~0.5 ms in a data centre) cost more than most local work, so minimise them","Use the 80/20 rule to size the cache to the hot subset rather than the full data set"]},{q:"Your estimate comes out to 90 TB of storage over five years and the interviewer looks sceptical. How do you defend a rough number and why is precision not the goal?",rubric:["Show the method: writes per day x bytes per record x retention days","State the assumptions (record size, growth) and offer to adjust them","The goal is the right power of ten to decide between one machine and many, not exact arithmetic","Relate the number back to a design decision, for example sharding or object storage"]}],bites:[{emoji:"🍕",title:"Twenty guests or two thousand?",body:`You've been put in charge of food for a party. Before you choose between your own kitchen and a catering company, you need **one** rough number: is it twenty guests or two thousand?

You don't need the exact count. "About two thousand" already tells you one oven won't cope. Skip that sum and every later choice (how many ovens, how many cooks, how much fridge space) is a wild guess. 🎲

Building big apps works the same way. Designing the machines and pieces behind an app like Instagram is called **system design**, and it's a classic job-interview topic. A **system** here just means all the computers and programs that work together to run an app.

An app used by a few hundred people runs happily on one computer. An app used by fifty million people needs dozens of computers, clever shortcuts and copies of its data. The quick rough sum that tells you which world you're in is called **back-of-envelope estimation**: maths so rough you could do it on the back of an envelope.

**In this lesson you'll learn to:**
- turn "how many users" into "how many requests per second", step by step,
- work out how much storage and network capacity you need,
- remember a dozen speed numbers that explain *why* designs look the way they do,
- defend a rough answer when an interviewer raises an eyebrow 🤨,
- and turn every number into a decision.

Every word gets explained as we go. Grab your envelope. ✉️`,words:["system design","system","back-of-envelope estimation"],quiz:{q:"Why do you estimate before designing anything?",options:["To get the exact number of users","Because the rough size decides which design you need","Because interviewers like long division"],answer:1,why:"Like twenty versus two thousand guests, the rough size tells you whether one machine will do or you need many. The exact count doesn't change the decision; the rough size does."}},{emoji:"🍽️",title:"Clients, servers and requests",explain:{what:"The basic shape of almost every app: a client sends requests to a server, which reads or saves data in a database and sends back a response.",how:"Your phone (the client) sends a message over the internet. A server program receives it, asks the database for what it needs, and replies with a response.",why:"Estimation is just counting these pieces: requests per second, bytes per response and data in the database. Knowing the cast tells you what to count."},body:`Let's meet the cast. Picture a restaurant. 🍽️

- You, the diner, place an **order**.
- The **kitchen** cooks it and sends back a plate.
- The kitchen keeps a **storeroom** and a record book of everything it owns.

In computing:

- The **client** is the app on your phone or the website in your browser: the diner.
- A **request** is a message the client sends asking for something ("show me my feed"): the order.
- A **server** is a computer (or the program on it) that waits for requests and sends back answers, called **responses**: the kitchen.
- A **database** is the program that stores data permanently and lets you look it up later: the storeroom and record book.

\`\`\`text
  [client]  --- request: "show me post 42" --->  [server]  ---> [database]
  (your phone)                                    (kitchen)       (storeroom)
            <--- response: the post ----------
\`\`\`

When you open an app, your phone sends a request across the **internet** (the worldwide network that connects computers) to a server. The server usually asks the database for the data, then sends a response back.

Every number in this lesson is really counting one of these things: how many requests arrive, how big the responses are, or how much the database has to keep.`,words:["client","request","server","response","database","internet"],quiz:{q:"In the restaurant picture, what plays the part of the database?",options:["The diner","The storeroom and record book","The order"],answer:1,why:"The database is where data is kept permanently, like the storeroom. The diner is the client and the order is the request."}},{emoji:"⏱️",title:"How long, and how many?",explain:{what:"Latency is how long one request takes; throughput (RPS or QPS) is how many requests are handled per second; DAU is how many different people use the app per day.",how:"You start from DAU, turn it into requests per second (throughput), and separately ask how long each request takes (latency).",why:"They fail in different ways and have different fixes: more servers raise throughput, while faster storage or fewer trips over the network cut latency."},body:`Two words describe how well a system copes, and they measure different things.

**Latency** is *how long one request takes*: from the moment the client asks to the moment the answer arrives. In the restaurant, it's how long one diner waits for their plate. ⏳

**Throughput** is *how many requests the system handles per second*. In the restaurant, it's how many plates leave the kitchen every minute. 🍝🍝🍝

They're not the same! A kitchen could serve each plate in 5 minutes (good latency) but only manage 10 plates an hour (bad throughput). Adding cooks raises throughput without making any single plate faster.

Throughput is usually written as **RPS**, **requests per second**, or **QPS**, short for query-per-second. A **query** is a request that asks for data. In interviews the two abbreviations mean the same thing.

The starting number for almost every estimate is **DAU**, **daily active users**: how many *different* people use the product on a typical day. A person who opens the app ten times still counts once.

| Word | Question it answers | Restaurant version |
|---|---|---|
| latency | how long does one request take? | wait for one plate |
| throughput (RPS) | how many requests per second? | plates per minute |
| DAU | how many people show up per day? | diners per day |`,words:["latency","throughput","RPS","QPS","query","DAU"],quiz:{q:"A kitchen hires five more cooks. Each dish still takes 10 minutes. What improved?",options:["Latency","Neither","Throughput"],answer:2,why:"More cooks means more plates per minute, which is throughput. Each plate still takes 10 minutes, so latency (the wait for one plate) didn't change."}},{emoji:"🪜",title:"The power-of-ten ladder",explain:{what:"A ladder linking traffic size to design: each step up by a power of ten (100, 1,000, 10,000, 100,000 requests per second) needs new building blocks.",how:"Estimate your peak requests per second, find its rung, and that tells you which pieces (load balancer, cache, replicas, sharding) you can justify.",why:`Without a number you can't justify adding anything. With one, you can say "10,000 per second is past one database, so I'm adding a cache", which is exactly what interviewers want.`},body:`Why bother estimating? Because **numbers decide designs**. Here's a rough ladder to keep in your head:

| Requests per second at the busiest moment | What it usually needs |
|---|---|
| under 100 | one server, one database |
| about 1,000 | a few servers behind a load balancer, good database indexes |
| about 10,000 | a cache in front of the database, read replicas |
| 100,000 and up | heavy caching, many servers, probably sharding |

New words, quickly (each gets its own deeper lesson later):
- A **load balancer** is a traffic cop 👮: it receives every request and hands it to whichever server is least busy, so the work (the **load**) is shared out.
- A database **index** is like the index at the back of a book: a sorted lookup table that lets the database find a row without reading everything.
- A **cache** is a small, very fast store of popular data, like the ready-made sandwiches by the till, so you skip the slow trip to the storeroom.
- A **replica** is a copy of the database on another machine, so reads can be shared between copies. A photocopy of the record book.
- **Sharding** means splitting the data across several machines, each holding one slice (a **shard**). Like a phone book split into an A to M volume and an N to Z volume.

Notice the rows go up by **ten times** each. The goal of estimation is landing on the right **power of ten**: hundreds, thousands or hundreds of thousands? Being 20 percent off never changes the design. Being 100 times off always does.`,words:["load balancer","index","cache","caching","replica","sharding","shard","power of ten"],quiz:{q:"Your estimate is 12,000 requests per second, but it might really be 14,000. Does the extra 2,000 change the design?",options:["No, both land on the same power of ten","Yes, it doubles the number of databases","Yes, you must redo every calculation exactly"],answer:0,why:'12,000 and 14,000 are both "about ten thousand", the same rung of the ladder. Only a jump to a different power of ten (say 1,000 or 100,000) changes the design.'}},{emoji:"🧮",title:"Step 1: from users to requests per second",explain:{what:"Turning daily users into average requests per second.",how:"Multiply daily active users by actions per user per day to get requests per day, then divide by the seconds in a day (86,400, rounded to 100,000 by knocking off five zeros).",why:"Servers and databases are rated in requests per second, so you need that unit to compare your traffic against what one machine can handle."},body:`Here's the recipe. Work from **users** to **requests** to **bytes**, and round at every step.

**Step 1a: requests per day.**
Take the daily active users and multiply by how many times each one does the action per day.

> requests per day = DAU × actions per user per day

If the interviewer hasn't given a number, *make one up and say it out loud*: "Let's assume 10 million daily users."

**Step 1b: spread it over the day.**
How many seconds are in a day?

| Piece | Sum | Result |
|---|---|---|
| hours in a day | 24 | 24 |
| minutes | 24 × 60 | 1,440 |
| seconds | 1,440 × 60 | **86,400** |

So the **average** requests per second (the total spread evenly over the whole day) is:

> average RPS = requests per day ÷ 86,400

Dividing by 86,400 in your head is miserable. 😩 So round it to **100,000**. Dividing by 100,000 just means **knocking five zeros off**.

**Try it:** 10 million users × 10 requests each = 100,000,000 requests a day.
- Exact: 100,000,000 ÷ 86,400 ≈ 1,157 per second.
- Shortcut: 100,000,000 ÷ 100,000 = **1,000 per second** (knock off five zeros).

The shortcut comes out about 15 percent low, because 100,000 is a bit bigger than 86,400. That's fine: same power of ten. Just say "I'm rounding a day to a hundred thousand seconds" so the interviewer knows you know.`,words:["average"],quiz:{q:"2 million users each make 50 requests a day. Using the shortcut, about how many requests per second is that on average?",options:["100","1,000","10,000"],answer:1,why:"2,000,000 × 50 = 100,000,000 a day. Knock off five zeros (divide by 100,000): 1,000 per second. The exact answer, about 1,157, is the same power of ten."}},{emoji:"🌆",title:"Step 2: design for the rush hour",explain:{what:"The peak is the busiest moment of the day; it's usually about 2 to 5 times the average.",how:"Take your average requests per second and multiply by 2 to 5 to get a peak range. Design for the top of that range.",why:"Systems break at their busiest moment. A design sized for the average would be overloaded every rush hour."},body:`The average pretends traffic is spread perfectly evenly, like a café that sells the same number of coffees at 4 a.m. as at 8 a.m. Real life isn't like that. ☕

A social app is quiet at 4 a.m. and packed at 9 p.m. The busiest moment of the day is called the **peak**. A good rule of thumb:

> **peak ≈ 2 to 5 × the average**

Continuing our example of 1,000 requests per second on average:

| Peak factor | Sum | Peak RPS |
|---|---|---|
| 2 × | 1,000 × 2 | 2,000 |
| 3 × | 1,000 × 3 | 3,000 |
| 5 × | 1,000 × 5 | 5,000 |

**Always design for the peak.** Why? Because systems fall over at the busiest moment, not the average one. If the café staffs for the average customer flow, the line goes out the door every morning rush, and in an app that line means slow pages, errors and angry users. Sizing for the average means being broken every single evening. 🔥

So the usual phrase in an interview is: *"About 1,000 a second on average; at 2 to 5 times for peak, call it 2,000 to 5,000. I'll design for 5,000."*`,words:["peak"],quiz:{q:"Average traffic is 4,000 requests per second. What should you design for?",options:["4,000 per second, because that's the real number","About 400 per second, because most of the day is quiet","Roughly 8,000 to 20,000 per second, the peak"],answer:2,why:"Peak is 2 to 5 times average: 4,000 × 2 = 8,000 and 4,000 × 5 = 20,000. Designing for the average would mean falling over at the busiest times."}},{emoji:"✍️",title:"Reads versus writes",explain:{what:"A read fetches existing data; a write saves new or changed data. The read-to-write ratio is how many reads happen per write.",how:"Split your requests into reads and writes using the ratio (say 10 reads per write), then estimate each separately.",why:"Reads can be served from copies (caches, replicas), but writes must reach the permanent record and are the only thing that makes storage grow, so they need different fixes."},body:`Not all requests are equal. They come in two flavours:

- A **read** fetches data that already exists: "show me this post", "load my feed". Reading a page of a book.
- A **write** saves new or changed data: "publish this post", "like this photo". Writing a new line in the record book. ✍️

Why separate them? Because they stress different things.

- **Reads** can be served from copies. If ten people want the same post, a cache or a replica can hand out copies.
- **Writes** must land in the real, permanent record, and every copy must eventually learn about them. They're harder to spread out.
- Only writes make **storage** grow. Reading a post a million times doesn't add a single byte.

The **read-to-write ratio** says how many reads happen for every write. Most apps read far more than they write: you scroll past hundreds of posts for each one you publish. A ratio of 10 to 1 or even 100 to 1 is normal.

**Example:** 100 million new short links are created a day (writes). With 10 reads per write:

| What | Sum | Per second (÷ 100,000) |
|---|---|---|
| writes per day | 100,000,000 | 1,000 |
| reads per day | 100,000,000 × 10 = 1,000,000,000 | 10,000 |

Same app, but the reads are ten times busier. That's why read-heavy apps lean on caches and replicas.`,words:["read","write","read-to-write ratio"],quiz:{q:"An app gets 500 writes per second and has a read-to-write ratio of 20 to 1. How many reads per second?",options:["25","10,000","520"],answer:1,why:"Twenty reads for every write: 500 × 20 = 10,000 reads per second. Reads usually dominate, which is why caches matter so much."}},{emoji:"💾",title:"Bits, bytes and the size ladder",explain:{what:"Bits and bytes are the units of data: a bit is one 0 or 1, a byte is 8 bits, and KB, MB, GB, TB, PB each go up about 1,000 times.",how:"Count bytes per item, then multiply up and convert: every three zeros moves you one step along KB, MB, GB, TB, PB. Divide bits by 8 to get bytes.",why:'Storage and network estimates are just byte counts. Knowing the ladder lets you say "50 billion bytes is 50 GB" instantly, and avoiding the bits-versus-bytes mix-up keeps you from being 8 times off.'},body:`To estimate storage, we need units for "how much data".

- A **bit** is the smallest piece of information a computer stores: a single 0 or 1, like a light switch that's off or on. 💡
- A **byte** is 8 bits. That's enough to store one plain letter, like "a".

Bigger amounts get bigger names, and **each step is about 1,000 times the one before**:

| Unit | Short | About | Feels like |
|---|---|---|---|
| kilobyte | KB | 1,000 bytes | a short email |
| megabyte | MB | 1,000,000 bytes (a million) | a phone photo |
| gigabyte | GB | 1,000,000,000 bytes (a billion) | a film |
| terabyte | TB | 1,000,000,000,000 bytes (a trillion) | a big laptop drive |
| petabyte | PB | 1,000 TB (a quadrillion bytes) | a big company's data |

**Powers of two.** Computers count in twos, and 2 multiplied by itself 10 times (written 2 to the power 10) is 1,024, which is nearly a thousand. That's why a KB is "about" 1,000. The pattern continues neatly:

| Power of two | Exact | About | Unit |
|---|---|---|---|
| 2 to the 10 | 1,024 | a thousand | KB |
| 2 to the 20 | 1,048,576 | a million | MB |
| 2 to the 30 | about 1.07 billion | a billion | GB |
| 2 to the 40 | about 1.1 trillion | a trillion | TB |

For estimates, treat them as exact thousands. Nobody minds the extra 2 percent.

⚠️ One trap: **storage** is measured in **bytes**, but **network speed** is usually quoted in **bits** per second. A "100 megabit" connection moves 100 ÷ 8 = 12.5 megabytes per second.`,words:["bit","byte","KB","MB","GB","TB","PB","power of two"],quiz:{q:"50,000,000,000 bytes is about...",options:["50 MB","50 GB","50 TB"],answer:1,why:"Count the zeros in groups of three: 50 + 9 zeros. Three zeros is KB, six is MB, nine is GB. So it's 50 GB."}},{emoji:"🗄️",title:"Step 3: how much storage?",explain:{what:"Storage is how many bytes you must keep: writes per day × bytes per record × days kept (retention).",how:"Estimate bytes per record by listing its fields and adding their sizes, round up, then multiply by writes per day and by the number of days kept.",why:"The total tells you whether data fits on one machine or must be split across many (sharding), or moved to cheaper bulk storage."},body:`Storage only grows when you **write**. So the formula is:

> **storage = writes per day × bytes per record × days you keep the data**

A **record** is one saved item, like one row in a spreadsheet: one post, one message, one link. Each record is made of **fields**, the columns of that row.

To guess bytes per record, **list the fields** and add rough sizes:

| Field | What it is | Rough size |
|---|---|---|
| id | a number that uniquely names the record | 8 bytes |
| timestamp | the date and time it was made | 8 bytes |
| URL | a web address like \`https://example.com/page\` | 100 to 200 bytes |
| short text post | a few sentences | a few hundred bytes |

A **URL** is a web address: the text you type in a browser bar to reach a page.

How long you keep data is called **retention**: one year, five years, forever.

**Mini example:** 1 million new posts a day, about 1,000 bytes each (a generous round-up), kept 3 years.

| Step | Sum | Result |
|---|---|---|
| per day | 1,000,000 × 1,000 bytes | 1,000,000,000 bytes = 1 GB |
| per year | 1 GB × 365 | 365 GB |
| 3 years | 365 GB × 3 | about 1,100 GB ≈ **1.1 TB** |

**Round up generously.** Databases add hidden extra bytes for their own bookkeeping, and apps grow. Over-estimating a little is safe; under-estimating means running out of space.`,words:["record","field","id","timestamp","URL","retention"],quiz:{q:"10 million records a day, 200 bytes each, kept 1 year. About how much storage?",options:["730 GB","73 MB","7.3 PB"],answer:0,why:"10,000,000 × 200 = 2,000,000,000 bytes = 2 GB a day. × 365 = 730 GB. Count zeros carefully: 2 followed by 9 zeros is 2 GB."}},{emoji:"📶",title:"Step 4: bandwidth",explain:{what:"Bandwidth is how much data flows over the network per second.",how:"Multiply requests per second by bytes per response. If the speed is given in bits, remember 8 bits make a byte.",why:"Most text services need little bandwidth, but media like video can need tens of gigabits per second, which forces you to use a CDN to serve copies close to users."},body:`**Bandwidth** is how much data flows over the network each second. Think of it as the width of a pipe: a wider pipe carries more water per second. 🚰

> **bandwidth = requests per second × bytes per response**

**Example 1, small responses.** A link-shortening service answers 11,600 requests per second, each response about 500 bytes:

| Step | Sum | Result |
|---|---|---|
| bytes per second | 11,600 × 500 | 5,800,000 bytes |
| in MB | 5,800,000 ÷ 1,000,000 | about **6 MB per second** |

That's tiny. One ordinary server's network connection handles it easily, so bandwidth isn't a worry here.

**Example 2, video.** 10,000 people stream video at the same moment, each at 5 megabits per second (remember: network speeds use **bits**):

| Step | Sum | Result |
|---|---|---|
| total | 10,000 × 5 megabits | 50,000 megabits per second |
| in gigabits | 50,000 ÷ 1,000 | **50 gigabits per second** 🤯 |

That's far more than a few servers in one building can push out. This number is what tells you video must be served through a **CDN** (content delivery network): many servers spread around the world, each holding copies of popular files close to the people watching. Like a chain of local kiosks instead of one central shop.

So bandwidth is often the number that's boring (example 1), but when it isn't boring, it changes the whole design.`,words:["bandwidth","CDN"],quiz:{q:"2,000 people stream at 4 megabits per second each. Total bandwidth?",options:["8 gigabits per second","2,004 megabits per second","500 megabits per second"],answer:0,why:"2,000 × 4 = 8,000 megabits per second = 8 gigabits per second (divide by 1,000). Bandwidth is requests (here, streams) times size per second."}},{emoji:"🐍",title:"The estimator in code",explain:{what:"The estimation recipe written as a short Python function: users in, average and peak requests per second and storage out.",how:"It multiplies users by actions, divides by 86,400 seconds, multiplies by a peak factor, then multiplies writes per day by record size and days kept.",why:"Seeing every step as one line shows that estimation is just a chain of multiplications and divisions, with nothing hidden."},body:"Here's the whole recipe as a small **Python** program (Python is a programming language that reads almost like English). You don't need to write this in an interview, but reading it makes every step concrete.\n\n```python\nSECONDS_PER_DAY = 86_400\n\ndef estimate(dau, actions_per_user, bytes_per_write, write_fraction,\n             peak_factor=3, years=5):\n    per_day = dau * actions_per_user\n    avg_rps = per_day / SECONDS_PER_DAY\n    peak_rps = avg_rps * peak_factor\n    writes_per_day = per_day * write_fraction\n    storage_bytes = writes_per_day * bytes_per_write * 365 * years\n    return round(avg_rps), round(peak_rps), storage_bytes / 1e12\n\nprint(estimate(50_000_000, 20, 500, 0.1))\n```\n\nLine by line:\n- Line 1 makes a **variable** (a named box holding a value) called `SECONDS_PER_DAY`. The underscore in `86_400` is just a digit separator, like a comma, so big numbers are readable.\n- `def estimate(...)`: `def` starts a **function**, a named reusable recipe. The names in brackets are its inputs: daily users, actions per user, bytes per saved record, the fraction of actions that are writes, and two inputs with a **default value** (used if you don't give one): a peak factor of 3 (middle of 2 to 5) and 5 years.\n- `per_day`: users × actions = requests per day. `*` means multiply.\n- `avg_rps`: spread over the day. `/` means divide.\n- `peak_rps`: scale up to the rush hour.\n- `writes_per_day`: if 10 percent of actions are writes, `write_fraction` is 0.1.\n- `storage_bytes`: writes per day × bytes each × 365 days × years.\n- `return` hands back three answers. `round` rounds to a whole number; `1e12` means 1 followed by 12 zeros (a trillion), so dividing by it converts bytes to **terabytes**.\n- `print` shows the result on screen: `(11574, 34722, 91.25)`. That's about 11,600 average, 34,700 peak and 91 TB, matching our hand sums coming up.",words:["Python","variable","function","def","default value","return","round","print"],quiz:{q:"In the function, what does `peak_factor=3` mean?",options:["The peak is exactly 3 requests","If you don't give a peak factor, it uses 3","The function runs 3 times"],answer:1,why:"`peak_factor=3` is a default value: used whenever the caller doesn't supply one. 3 is the middle of the usual 2 to 5 range."}},{emoji:"🐢",title:"The latency ladder",explain:{what:"A ladder of rough times: memory ~100 ns, SSD read ~100 µs, round trip in a data centre ~0.5 ms, disk seek ~10 ms, across an ocean ~150 ms.",how:"Convert everything to nanoseconds and divide: 100,000 ÷ 100 shows memory is 1,000 × faster than SSD; 10,000,000 ÷ 100 shows it's 100,000 × faster than disk.",why:"The exact figures vary by machine, but the ratios explain the big design rules: keep busy data in memory, and avoid unnecessary trips over the network."},body:`Now the most famous numbers in system design: **how long basic operations take**. First, tiny time units:

| Unit | Short | Fraction of a second |
|---|---|---|
| millisecond | ms | a thousandth |
| microsecond | µs (or "us") | a millionth |
| nanosecond | ns | a billionth |

So 1 ms = 1,000 µs = 1,000,000 ns.

Next, the places data can live:
- **Memory** (also called **RAM**): the computer's fast working space. Like your desk: everything within arm's reach, but cleared when the power goes off.
- An **SSD** (solid-state drive): permanent storage with no moving parts. A filing cabinet in the same room.
- A **hard disk**: older permanent storage with a spinning platter. A little arm must physically move to the right spot, called a **seek**. A filing cabinet in the basement. 🐢

And trips between machines: a **round trip** is a message going to another machine and the reply coming back. A **data centre** is a building full of servers.

| Operation | Rough time | In ns | Compared with memory |
|---|---|---|---|
| read from memory | 100 ns | 100 | 1 × |
| random read from an SSD | 100 µs | 100,000 | 1,000 × |
| round trip inside one data centre | 0.5 ms | 500,000 | 5,000 × |
| seek on a spinning disk | 10 ms | 10,000,000 | 100,000 × |
| round trip across an ocean | 150 ms | 150,000,000 | 1,500,000 × |

**Derive the ratios yourself:**
- SSD vs memory: 100,000 ns ÷ 100 ns = **1,000**. Memory is about a thousand times faster.
- Disk vs memory: 10,000,000 ns ÷ 100 ns = **100,000**. Memory is about a hundred thousand times faster. 🤯

If a memory read took 1 second, a disk seek would take more than a day.`,words:["millisecond","microsecond","nanosecond","memory","RAM","SSD","hard disk","seek","round trip","data centre"],quiz:{q:"Using the ladder, roughly how many memory reads fit in the time of ONE round trip inside a data centre?",options:["5","5,000","5 million"],answer:1,why:"0.5 ms = 500,000 ns. One memory read is 100 ns. 500,000 ÷ 100 = 5,000. One network trip costs as much as thousands of memory reads."}},{emoji:"🔥",title:"Three rules hiding in the ladder",explain:{what:"Three design rules from the latency ladder: keep hot data in memory, minimise network round trips, and put data close to users.",how:"Put the hot data set in an in-memory cache; batch requests or run independent ones in parallel; serve popular files from a CDN near users.",why:"Memory is thousands of times faster than storage, and a single network trip costs as much as thousands of memory reads, so these choices cut waiting time by huge factors."},body:`The ladder isn't trivia. Three design rules fall straight out of it.

**Rule 1: hot data belongs in memory.** Usually a small part of the data gets most of the requests: today's viral post, the home page, a celebrity's profile. That small busy part is the **hot data set**. If memory is 1,000 times faster than an SSD and 100,000 times faster than disk, then anything read constantly should sit in an **in-memory cache**, a cache kept in RAM. That's the whole reason caches exist. 🔥

**Rule 2: network trips are expensive.** One round trip inside a data centre (0.5 ms) costs as much time as about 5,000 memory reads. So:
- fetch ten things in **one** request, not ten separate requests. Bundling requests like this is called **batching**;
- if calls don't depend on each other, send them at the same time (**in parallel**) rather than one after another.

Ten calls one after another, each 0.5 ms:

| Calls | Sum | Network time |
|---|---|---|
| 10 one after another | 10 × 0.5 ms | 5 ms |
| 1 batched call | 1 × 0.5 ms | 0.5 ms |

**Rule 3: distance is expensive.** Crossing an ocean costs about 150 ms, no matter how fast your code is: it's limited by the speed of light through cables. 🌍 The fix is to put copies near users, which is exactly what a CDN does.`,words:["hot data set","in-memory cache","batching","in parallel"],quiz:{q:"A page makes 8 separate calls, one after another, to services in the same data centre. What's the best first fix?",options:["Buy faster hard disks","Batch them or run independent calls in parallel","Move the servers across the ocean"],answer:1,why:"8 × 0.5 ms = 4 ms of pure network waiting. Batching (one trip) or running them at the same time cuts that most. Disks aren't the bottleneck here."}},{emoji:"🥪",title:"How big should the cache be? The 80/20 rule",explain:{what:"The 80/20 rule says about 20 percent of items get about 80 percent of the requests, so a cache only needs the hot 20 percent.",how:"Work out how much data is read in a day, then take 20 percent of it as the cache size.",why:"Memory is expensive and limited. Caching the hot subset catches most reads at a tiny fraction of the cost of caching everything."},body:`Memory is fast but expensive, and there's far less of it than disk. So you can't cache *everything*. How much is enough?

Use the **80/20 rule**: a rule of thumb that roughly **20 percent of the items get 80 percent of the requests**. In a café, 20 percent of the menu (coffee, croissants) makes most of the sales. 🥐 So keep *those* ready at the till.

> **cache size ≈ 20 percent × the data read in a day**

**Worked example.** A link service serves about 100 million different links a day, about 500 bytes each.

| Step | Sum | Result |
|---|---|---|
| data read in a day | 100,000,000 × 500 bytes | 50,000,000,000 bytes = 50 GB |
| hot 20 percent | 50 GB × 0.2 | **10 GB** |

One cache server holds 10 GB comfortably. Meanwhile the full data set might be 90 TB, which would never fit in memory, and doesn't need to.

**Why does this work?** Because the 20 percent you cache answers about 80 percent of all reads. Only the remaining 20 percent of reads go to the slower database. You get most of the speed for a tiny slice of the memory.

The trap is the opposite instinct: "memory is fast, so let's cache it all". With 90 TB of data, that's thousands of times more memory than you need. 💸`,words:["80/20 rule"],quiz:{q:"A service reads 200 GB of distinct data per day. Using the 80/20 rule, about how big should the cache be?",options:["200 GB","40 GB","160 GB"],answer:1,why:"Cache the hot 20 percent: 200 GB × 0.2 = 40 GB. That 20 percent answers about 80 percent of the reads. Caching all 200 GB costs five times the memory for little extra gain."}},{emoji:"🏋️",title:"What one machine can handle",explain:{what:"Rough limits for one machine: a relational database does low thousands of writes and around 10,000 simple reads per second; one Redis cache around 100,000 operations per second.",how:"Divide your peak requests per second by the ceiling of the component that will receive them to see if one is enough or how many you need.",why:"This is the step that turns a number into a design: if your peak is above one machine's ceiling, you can justify caches, replicas or sharding."},body:`To turn "requests per second" into "how many machines", you need rough **ceilings** for one machine. These are for sizing only; real numbers vary a lot.

| One machine running... | Rough ceiling |
|---|---|
| a relational database | low thousands of writes per second, perhaps 10,000 simple reads |
| a web server | thousands of requests per second |
| a Redis cache | around 100,000 operations per second |
| a message broker such as Kafka | on the order of a million small messages per second |

What are these?
- A **relational database** stores data in tables of rows and columns, like linked spreadsheets, and is very careful about keeping data correct. That care costs speed on writes.
- **Redis** is a popular in-memory cache. Because it keeps everything in RAM, it's very fast.
- A **message broker** (like **Kafka**) is a post office for messages between programs: one part of the system drops off messages and others pick them up later.

**Using the ceilings.** Suppose the peak is 30,000 reads per second:

| Option | Sum | Verdict |
|---|---|---|
| one database alone | 30,000 vs about 10,000 | about 3 × too much 😬 |
| one Redis cache in front | 30,000 vs about 100,000 | comfortable ✅ |

So: put a cache in front, and add read replicas for the requests that miss the cache. That's an estimate turning directly into a design.`,words:["relational database","Redis","message broker","Kafka"],quiz:{q:"Peak writes are 20,000 per second. One relational database handles low thousands of writes per second. What does this suggest?",options:["One database is plenty","Add a cache, since caches speed up writes","Writes must be split across machines (sharding)"],answer:2,why:"20,000 writes is several times past one database's write ceiling. A cache mostly helps reads; writes must land in permanent storage, so you split them across machines."}},{emoji:"📆",title:"Availability in nines",explain:{what:"Availability is the fraction of time the system works, described in nines (99.9 percent is three nines).",how:"Multiply 8,760 hours a year by the down fraction: 99.9 percent up means 0.1 percent down, so 8,760 × 0.001 ≈ 8.8 hours a year.",why:"Each extra nine is ten times less downtime but much more cost, so stating the target in hours helps decide how much backup machinery is worth building."},body:`One more number interviewers love. **Availability** is the fraction of time a system is up and answering correctly. It's written as a percentage, and people describe it in **nines**: 99.9 percent is "three nines", 99.99 percent is "four nines".

Those decimals look tiny, so let's turn them into hours. A year has:

> 365 days × 24 hours = **8,760 hours**

| Availability | Down fraction | Sum | Downtime per year |
|---|---|---|---|
| 99 percent (two nines) | 0.01 | 8,760 × 0.01 | about 88 hours (3.7 days) |
| 99.9 percent (three nines) | 0.001 | 8,760 × 0.001 | about 8.8 hours |
| 99.99 percent (four nines) | 0.0001 | 8,760 × 0.0001 | about 0.88 hours ≈ **53 minutes** |
| 99.999 percent (five nines) | 0.00001 | 8,760 × 0.00001 | about 5 minutes |

**Each extra nine means ten times less downtime.** And each one costs much more engineering: spare machines, copies in other buildings, automatic switching when something breaks. ⚙️

Going from three nines to four means cutting yearly downtime from a working day to under an hour. Five nines leaves about five minutes a year, less than one restart. That's why you should ask what the product really needs, rather than promising "five nines" for a hobby app.`,words:["availability","nines"],quiz:{q:"About how much downtime per year does 99.99 percent availability allow?",options:["About 53 minutes","About 8.8 hours","About 3.7 days"],answer:0,why:"8,760 hours × 0.0001 = 0.876 hours, about 53 minutes. 8.8 hours is three nines (99.9 percent); 3.7 days is two nines."}},{emoji:"🧑‍🍳",title:"Worked example A: 50 million users",explain:{what:"A full estimate from 50 million daily users at 20 requests each to a peak figure and a design.",how:"1 billion requests a day ÷ about 100,000 seconds = about 10,000 per second; × 2 to 5 = 20,000 to 50,000 at peak; compare with one machine's ceiling.",why:"It shows the whole chain in under a minute and ends where it must: with a decision (load balancer, cache, replicas, sharding) backed by a number."},body:`Let's do a full interview-style estimate. The question: *a service has 50 million daily active users, each making 20 requests a day.* Say each step out loud and write the results in a corner of the board.

**Step 1: requests per day.**

| Sum | Result |
|---|---|
| 50,000,000 × 20 | 1,000,000,000 = **1 billion a day** |

**Step 2: average per second.**

| Way | Sum | Result |
|---|---|---|
| exact | 1,000,000,000 ÷ 86,400 | about 11,600 per second |
| shortcut | 1,000,000,000 ÷ 100,000 (knock off 5 zeros) | **10,000 per second** |

Same power of ten, so the shortcut is fine.

**Step 3: peak.**

| Factor | Sum | Result |
|---|---|---|
| 2 × | 10,000 × 2 | 20,000 |
| 5 × | 10,000 × 5 | 50,000 |

So **20,000 to 50,000 requests per second at peak**. Design for that.

**Step 4: what it decides.** Compare with the ceilings: one relational database handles about 10,000 simple reads a second; one web server a few thousand requests.

\`\`\`text
peak 50,000 req/s
   |
   v
[load balancer] --> [server] [server] [server] ... (many)
                         |
                    [cache]  (catches the hot reads)
                         |
              [database] + [read replicas]  (+ shards if writes are heavy)
\`\`\`

Out loud: *"50,000 a second is far past one server and one database. So I need many servers behind a load balancer, a cache in front of the database, read replicas, and probably sharding if a big share are writes."* 🎯

Every component on that drawing is now **justified by a number**.`,quiz:{q:"In example A, which conclusion follows from 20,000 to 50,000 requests per second?",options:["One server and one database are enough","It needs more than one server and database, so caching, replicas and probably sharding are justified","Bandwidth will be the main problem"],answer:1,why:"Both numbers are several times past one machine's ceiling (a few thousand requests per server, about 10,000 reads per database). That justifies scaling out with a cache, replicas and likely shards."}},{emoji:"🔗",title:"Worked example B: a link shortener's storage",explain:{what:"A full storage, traffic, cache and bandwidth estimate for a link shortener.",how:"Size one record by listing fields (about 230 bytes, rounded to 500), then multiply by 100 million a day, 365 days and 5 years; derive reads from the 10 to 1 ratio, cache from the 80/20 rule.",why:"Each number lands on a decision: 90 TB means sharding, 10 GB of hot data means one cache server, 6 MB per second means bandwidth is a non-issue."},body:`A link shortener turns a long web address into a short one (like \`sho.rt/abc1234\`). Assume **100 million new short links a day**, kept for **five years**, with **10 reads per write**.

**1. Bytes per record.** List the fields:

| Field | Size |
|---|---|
| short code (7 characters) | 7 bytes |
| long URL | about 200 bytes |
| user id | 8 bytes |
| two timestamps (created, expires) | 16 bytes |
| **total** | **about 230 bytes** |

Round up generously to **500 bytes** to cover database bookkeeping and future fields.

**2. Storage.**

| Step | Sum | Result |
|---|---|---|
| per day | 100,000,000 × 500 bytes | 50,000,000,000 bytes = **50 GB** |
| per year | 50 GB × 365 | 18,250 GB ≈ **18 TB** |
| five years | 18 TB × 5 | **about 90 TB** |

**3. Traffic.**

| Step | Sum | Result |
|---|---|---|
| writes per second | 100,000,000 ÷ 86,400 | about 1,160 |
| reads per second | 1,160 × 10 | about 11,600 (× 3 at peak) |

**4. Cache.** Data read per day ≈ 100 million × 500 bytes = 50 GB. Hot 20 percent: 50 GB × 0.2 = **10 GB**. One cache server.

**5. Bandwidth.** 11,600 × 500 bytes = 5,800,000 bytes per second ≈ **6 MB per second**. Trivial.

**Decisions:** 90 TB is more than one database machine should hold, so **shard by short code**. 10 GB of hot data fits one cache. Bandwidth isn't a concern. 📋

Also good: really large files (images, videos) would go into **object storage**: a cheap, durable service that keeps big files under a name, like a warehouse of numbered shelves.`,words:["object storage"],quiz:{q:"In example B, if each record were 250 bytes instead of 500, how much storage over five years?",options:["About 45 TB","About 180 TB","About 9 TB"],answer:0,why:"Halving bytes per record halves the total: 90 TB ÷ 2 = 45 TB. Still tens of terabytes, so the design decision (shard it) doesn't change."}},{emoji:"🛡️",title:"Defending a rough number",explain:{what:"How to calmly justify a rough estimate when challenged.",how:"Repeat the formula with your numbers, name the shakiest assumption and show what happens if it changes, point out the power of ten survives, and tie it to the design decision. Offer to adjust.",why:"Interviewers check your reasoning, not your arithmetic. The decision depends on the order of magnitude, so showing the formula and assumptions proves the decision is sound."},body:`You say "about 90 TB" and the interviewer looks sceptical. 🤨 Don't panic, and don't apologise. A rough number is supposed to be rough. Here's a calm answer:

> "That's **100 million writes a day, times 500 bytes a record, times 365 days, times five years**. The 500 bytes is a generous guess; if records are nearer 250 bytes it halves to about 45 TB. Either way it's **tens of terabytes**, not gigabytes or petabytes, which is what matters: it's more than one database machine should hold, so I'd **shard by short code**. Happy to adjust the assumptions if you have better numbers."

Why does that work? Take it apart:

| Part of the answer | What it shows |
|---|---|
| "100 million × 500 × 365 × 5" | the formula: writes per day × bytes per record × days kept |
| "500 bytes is a generous guess" | you know which **assumption** (a thing you decided to believe for now) is shakiest |
| "if 250, about 45 TB" | you can redo it instantly |
| "tens of terabytes, either way" | the **order of magnitude** (the power of ten) is what counts |
| "so I'd shard" | the number leads to a design decision |
| "happy to adjust" | you're collaborating, not defending your ego |

**Why isn't precision the goal?** Because the design only changes when the power of ten changes. 45 TB or 90 TB: both mean "many machines". Spending five minutes on exact arithmetic would buy you nothing and cost you time to design.

An *unstated* assumption looks like a mistake. A *stated* one looks like judgement. ✨`,words:["assumption","order of magnitude"],quiz:{q:"An interviewer doubts your 90 TB figure. Which reply is strongest?",options:[`"Sorry, I'll redo it exactly with long division."`,'"90 TB is definitely right."',`"It's writes × bytes × days; if records are half the size it's 45 TB, still tens of TB, so I'd still shard. Happy to adjust."`],answer:2,why:"It shows the formula, tests the shakiest assumption, notes the power of ten holds, links to a decision and invites better numbers. Exact long division wastes time; flat insistence hides your reasoning."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everybody falls into at least one of these:

1. **Exact arithmetic on the board.** You want the "right" answer, so you spend five minutes on long division. Why it happens: school taught us exactness. Fix: say "call it ten thousand" and move on.
2. **Forgetting the peak.** The average *feels* like the real number. It isn't: 9 p.m. looks nothing like 4 a.m. Fix: always multiply by 2 to 5 and design for that.
3. **Mixing bits and bytes.** Network speeds are in bits, storage in bytes. Fix: divide bits by 8 to get bytes. Forgetting makes you 8 times off.
4. **Estimating, then ignoring the result.** A number that doesn't change the drawing was wasted time. Fix: say "11,600 reads a second is more than one database comfortably serves, so I'm adding a cache and replicas."
5. **Caching everything.** "Memory is fast, so cache all 90 TB!" Fix: size the cache to the hot 20 percent of a day's reads.
6. **Hiding assumptions.** Quietly picking 500 bytes looks like a mistake if the interviewer expected 200. Fix: say every assumption out loud and offer to change it.
7. **Counting zeros wrong.** 50,000,000,000 bytes is 50 GB, not 50 MB. Fix: count zeros in groups of three (thousand, million, billion).`,quiz:{q:"You estimated 10,000 reads per second on average and designed one database for 10,000. What did you forget?",options:["The peak: real traffic hits 2 to 5 times the average","Nothing, that's correct","To convert to bits"],answer:0,why:"Averages hide the rush hour. With a peak of 20,000 to 50,000, that one database would fall over every evening."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Estimation usually comes **right after you've agreed what the system must do**, and should take about **three minutes**.

**What to do:**
- **Say the formula as you go:** "100 million a day, divide by a hundred thousand, about a thousand a second, times ten for reads, so ten thousand reads a second."
- **Write two or three results in a corner of the board**: peak requests per second, total storage, cache size.
- **Point back to them** every time you add a component: "Because of that 10,000 figure, here's a cache."
- **Use their numbers if given.** If not, state your assumption and ask: "Is 50 million daily users reasonable?" That reads as teamwork.

**Follow-up questions to expect:**

| They ask | You answer |
|---|---|
| "Why is memory faster than SSD, and by how much?" | about 100 ns vs 100 µs, so roughly 1,000 times |
| "How big should the cache be?" | the hot 20 percent of a day's reads (the 80/20 rule) |
| "What if traffic doubles?" | the power of ten barely moves; name which piece hits its ceiling first, often the database |
| "Why not be more precise?" | the decision depends on the order of magnitude, not the third digit |
| "Why minimise network calls?" | a data-centre round trip (0.5 ms) costs as much as thousands of memory reads |

Interviewers aren't marking your arithmetic. They're checking that **your design follows from numbers** rather than from habit. 💪`,quiz:{q:"Traffic doubles. What's the best way to talk about it?",options:["Redo the whole design from scratch","Note it's still the same power of ten and say which component hits its ceiling first","Say doubling never matters"],answer:1,why:"Doubling rarely changes the power of ten, so most of the design holds. The useful insight is which piece breaks first (often the database) and what you'd add there."}},{emoji:"🏁",title:"Recap: your envelope toolkit",body:`Look what you can do now:

- ✉️ **Back-of-envelope estimation** finds the right **power of ten**, because that's what decides the design.
- 🧮 **Requests per second = DAU × actions per day ÷ 86,400.** Round the day to 100,000 seconds: knock off five zeros.
- 🌆 **Peak ≈ 2 to 5 × average.** Always design for the peak.
- 🗄️ **Storage = writes per day × bytes per record × days kept.** List fields to size a record, then round up.
- 📶 **Bandwidth = requests per second × bytes per response.** Network in bits, storage in bytes: divide by 8.
- 🐢 **Latency ladder:** memory ~100 ns, SSD ~100 µs, data-centre round trip ~0.5 ms, disk seek ~10 ms, ocean ~150 ms. Memory is ~1,000 × faster than SSD and ~100,000 × faster than disk.
- 🔥 **Hot data lives in an in-memory cache**; minimise network round trips; put copies near users with a CDN.
- 🥪 **Cache size ≈ 20 percent of a day's reads** (the 80/20 rule).
- 🏋️ **Ceilings:** a relational database does low thousands of writes per second; one Redis server ~100,000 operations.
- 🛡️ **Defend numbers** by showing the formula, stating assumptions and offering to adjust, then tie every number to a decision.

Next up: the **✅ Check** step. You'll do one of these estimates out loud. You've got this! 🎉`,quiz:{q:"Last one! 50 million users × 20 requests a day. Which chain is right?",options:["1 billion a day → about 10,000 per second → 20,000 to 50,000 at peak","1 million a day → 10 per second → 50 at peak","1 billion a day → 1 billion per second"],answer:0,why:"50 million × 20 = 1 billion a day. Knock off five zeros: about 10,000 per second. Times 2 to 5: 20,000 to 50,000 at peak."}}],glossary:[{term:"system design",meaning:"Planning the computers and programs behind an app, and how they fit together, so it works for many users. A common job-interview topic."},{term:"system",meaning:"All the computers and programs that work together to run an app."},{term:"back-of-envelope estimation",meaning:"Quick, rough arithmetic, rounded at every step, to find the rough size of something (hundreds? millions?) before designing."},{term:"client",meaning:"The app on someone's phone or the website in their browser: the part that asks for things."},{term:"request",meaning:'A message a client sends to a server asking for something, like "show me my feed".'},{term:"server",meaning:"A computer, or the program on it, that waits for requests and sends back answers."},{term:"response",meaning:"The answer a server sends back to a client after a request."},{term:"database",meaning:"A program that stores data permanently and lets you look it up, add to it and change it later."},{term:"internet",meaning:"The worldwide network that connects computers so they can send messages to each other."},{term:"latency",meaning:"How long one request or operation takes, from asking to getting the answer."},{term:"throughput",meaning:"How many requests a system handles per second."},{term:"RPS",meaning:"Requests per second: the usual unit for how busy a system is."},{term:"QPS",meaning:"Short for query-per-second. In interviews it means the same as requests per second."},{term:"query",meaning:"A request that asks a database or service for data."},{term:"DAU",meaning:"Daily active users: how many different people use the product on a typical day."},{term:"load balancer",meaning:"A traffic cop in front of several servers that hands each incoming request to one of them, so the work (the load) is shared."},{term:"index",meaning:"For a database: a sorted lookup table, like the index at the back of a book, that finds rows without reading everything."},{term:"cache",meaning:"A small, very fast store of popular data kept close at hand, so you can skip a slower trip to the database."},{term:"caching",meaning:"Keeping copies of popular data in a cache so most requests never reach the slower database."},{term:"replica",meaning:"A copy of a database kept on another machine, usually so reading can be shared between the copies."},{term:"sharding",meaning:"Splitting data across several machines so each one holds only a slice of it."},{term:"shard",meaning:"One slice of data when it's split across machines, like the A to M volume of a phone book."},{term:"power of ten",meaning:"Steps of 10, 100, 1,000, 10,000 and so on. Landing on the right one is the goal of estimating."},{term:"average",meaning:"The total shared out evenly. Average requests per second is a day's requests divided by the seconds in a day."},{term:"peak",meaning:"The busiest moment of the day. Usually about 2 to 5 times the average traffic."},{term:"read",meaning:'A request that fetches data that already exists, like "show me this post".'},{term:"write",meaning:'A request that saves new or changed data, like "publish this post".'},{term:"read-to-write ratio",meaning:"How many reads happen for each write. 10 to 1 means ten reads for every write."},{term:"bit",meaning:"The smallest piece of data a computer stores: a single 0 or 1."},{term:"byte",meaning:"8 bits: enough to store one plain letter."},{term:"KB",meaning:"Kilobyte: about a thousand bytes."},{term:"MB",meaning:"Megabyte: about a million bytes, or a thousand KB."},{term:"GB",meaning:"Gigabyte: about a billion bytes, or a thousand MB."},{term:"TB",meaning:"Terabyte: about a trillion bytes, or a thousand GB."},{term:"PB",meaning:"Petabyte: about a thousand terabytes."},{term:"power of two",meaning:"A number made by multiplying 2 by itself, like 2 × 2 × 2 = 8. 2 to the power 10 is 1,024."},{term:"record",meaning:"One saved item, like one row in a spreadsheet: one post, one message, one link."},{term:"field",meaning:"One piece of information inside a record, like a column in a spreadsheet: the id, the date, the text."},{term:"id",meaning:"Short for identifier: a number or code that names one record and no other."},{term:"timestamp",meaning:"A saved date and time, recording when something happened."},{term:"URL",meaning:"A web address, the text you type into a browser bar to reach a page, like https://example.com."},{term:"retention",meaning:"How long data is kept before it's deleted, like one year or five years."},{term:"bandwidth",meaning:"How much data flows over a network connection each second, like the width of a pipe."},{term:"CDN",meaning:"Content delivery network: many servers around the world holding copies of popular files close to the people using them."},{term:"Python",meaning:"A programming language (a set of words and rules for instructing a computer) that reads almost like English."},{term:"variable",meaning:"A named box in a program that holds a value, like SECONDS_PER_DAY = 86_400."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back a result."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"default value",meaning:"A value a function's input uses automatically when the caller doesn't give one, like peak_factor=3."},{term:"return",meaning:"Inside a function, hands the result back to whoever used the function and stops it."},{term:"round",meaning:"A Python tool that rounds a number to the nearest whole number: round(11574.07) gives 11574."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"millisecond",meaning:"A thousandth of a second, written ms."},{term:"microsecond",meaning:"A millionth of a second, written µs or us."},{term:"nanosecond",meaning:"A billionth of a second, written ns."},{term:"memory",meaning:"The computer's fast working space, where it keeps what it's using right now. Emptied when the power goes off."},{term:"RAM",meaning:"Another name for a computer's main memory: fast, but its contents vanish when the power goes off."},{term:"SSD",meaning:"Solid-state drive: permanent storage with no moving parts. Much faster than a hard disk, much slower than memory."},{term:"hard disk",meaning:"Older permanent storage with a spinning platter and a moving arm. Cheap but slow to find things."},{term:"seek",meaning:"On a hard disk, the arm physically moving to where the data sits. Takes about 10 milliseconds."},{term:"round trip",meaning:"A message going to another machine and the reply coming back."},{term:"data centre",meaning:"A building full of servers, with power, cooling and fast connections between them."},{term:"hot data set",meaning:"The small part of all the data that gets most of the requests, like today's popular posts."},{term:"in-memory cache",meaning:"A cache kept in RAM, so reading from it takes about 100 nanoseconds instead of a slow storage or network trip."},{term:"batching",meaning:"Bundling several small requests into one bigger request, so you pay for one round trip instead of many."},{term:"in parallel",meaning:"At the same time, rather than one after another."},{term:"80/20 rule",meaning:"A rule of thumb that roughly 20 percent of items get 80 percent of the requests (or sales, or use)."},{term:"relational database",meaning:"A database that stores data in tables of rows and columns and carefully keeps it correct. Handles low thousands of writes per second on one machine."},{term:"Redis",meaning:"A popular, very fast in-memory store, often used as a cache. One server handles around 100,000 operations per second."},{term:"message broker",meaning:"A program that passes messages between parts of a system, like a post office: some parts drop messages off, others pick them up."},{term:"Kafka",meaning:"A popular message broker that can take in around a million small messages per second."},{term:"availability",meaning:"The fraction of time a system is up and answering correctly, like 99.9 percent."},{term:"nines",meaning:'A way of saying availability: 99.9 percent is "three nines", 99.99 percent is "four nines".'},{term:"object storage",meaning:"A cheap, durable service for storing big files (photos, videos, backups) under a name, like a warehouse of numbered shelves."},{term:"assumption",meaning:'Something you decide to treat as true for now, such as "each record is about 500 bytes", and say out loud.'},{term:"order of magnitude",meaning:"The rough size of a number in powers of ten: tens, thousands, millions. 45 and 90 are the same order of magnitude."}]};export{e as default};
