const e={id:"sd-example-url-shortener",unitId:"design-worked-examples",order:1,title:"Worked example: URL shortener, start to finish",summary:"A URL shortener turns a long web address into a short code and sends anyone who visits the short link on to the original. This lesson walks the whole interview: requirements, estimates, API, data model, a diagram that grows as the load grows, and the two deep dives interviewers always reach for, generating unique codes and scaling the redirect path. It also covers the 301 versus 302 redirect choice and why it matters for analytics.",keyPoints:["API: POST /urls creates a short code; GET /{code} answers with a redirect to the long URL.","Seven base62 characters give 62 to the power 7, about 3.5 trillion codes, enough for ten years at 100 million links a day (365 billion).","Hashing the URL is simple but needs a collision check on every create; a counter in base62 is unique but guessable and a single counter is a write bottleneck.","Pre-allocated ID ranges or a key generation service let many servers issue codes with no per-request coordination.","Scale the read path in order: cache hot codes, add read replicas, then shard by code.","A 301 redirect is cached by browsers so later clicks never reach you; a 302 brings every click through, so choose 302 when analytics matter.","Redirects must be fast and highly available, because a broken redirect is a broken link on someone else's website."],body:"",resources:[{title:"Hello Interview: Design a URL shortener (Bitly)",url:"https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly",type:"article",free:!0},{title:"System Design Primer: Design Pastebin (a near-identical problem)",url:"https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/pastebin/README.md",type:"article",free:!0},{title:"ByteByteGo: System Design 101 (GitHub)",url:"https://github.com/ByteByteGoHq/system-design-101",type:"article",free:!0}],video:{youtubeId:"HHUi8F_qAXM",title:"How Does a URL Shortener Work?",channel:"ByteByteGo"},check:[{q:"Compare generating short codes by hashing the long URL versus encoding a database counter in base62. Which would you lead with and what weakness do you have to mitigate?",rubric:["Hashing is simple but needs a collision check on every create and may need salting","Counter plus base62 is guaranteed unique but sequential codes are guessable and a single counter bottlenecks writes","Mitigation: pre-allocated ranges or a key generation service so many servers can issue codes without coordination","Mention seven base62 characters give about 3.5 trillion codes, enough for the ten-year estimate"]},{q:"Why does a 301 redirect versus a 302 matter for this product, and which would you pick if the customer wants click analytics?",rubric:["301 is permanent and browsers cache it, so later clicks never reach your servers","302 is temporary, so every click comes through and can be counted","Pick 302 when analytics matter; 301 reduces load if analytics are not required","Note the trade-off between server load and visibility"]},{q:"Redirect traffic grows to 50,000 reads per second. Walk through the order in which you scale the read path and why.",rubric:["Cache hot codes in Redis first because reads dominate and hot codes are a small set","Add database read replicas to spread remaining reads","Shard by code when a single node cannot hold the data or write load","Keep redirects fast and highly available because a broken redirect is a broken link on someone else's site"]}],bites:[{emoji:"🎫",title:"The web's cloakroom ticket",body:`You want to text a friend a link to some trainers. The address is 200 characters of slashes, question marks and gibberish. It breaks when pasted into a message and looks like spam on a poster. 😬

A **URL shortener** (services like TinyURL) fixes this. You hand it the long address and get back something tiny, like \`sho.rt/2TX\`. Anyone who visits the short one is sent on to the long one automatically.

It's the web's **cloakroom ticket** 🧥: a small ticket that stands for something bigger kept somewhere safe. Show the ticket, get your coat.

For a hundred users this is trivial: one table with two columns, "ticket number" and "coat". The interview gets interesting **at scale**:
- If 100 million links are created a day, how do you make sure two links **never** get the same code?
- If each is clicked ten times, how do you answer tens of thousands of clicks per second, each in a few thousandths of a second?
- And if your service goes down, every printed poster and every shared post with your link on it breaks. 💥

This lesson walks a **complete system design interview** for a URL shortener, from the first question you ask to the final trade-offs, redrawing the design whenever the numbers force a change.

**You'll be able to:**
- give the whole design end to end,
- compare four ways to generate unique codes and pick one,
- scale the click path in the right order,
- and explain the sneaky 301-versus-302 question interviewers save for last.`,words:["URL shortener","system design interview"],quiz:{q:"What does a URL shortener do when someone visits a short link?",options:["Shows them a copy of the long page","Sends them on to the original long address","Asks them to log in"],answer:1,why:'The shortener only answers "where does this code point?" and sends the browser on to the long address. It never serves the real page itself.'}},{emoji:"🍽️",title:"The cast: URLs, clients, servers and HTTP",explain:{what:"The basic vocabulary of the web: a client sends an HTTP request for a URL to a server, which sends back a response with a status code and headers.",how:"The browser writes a request in HTTP's format; the server replies with a three-digit status code (200, 201, 301, 302, 404) and labelled headers like Location.",why:"A URL shortener is built almost entirely from these pieces: its whole job is answering one request with one status code and one header."},body:`Some words first, using a restaurant. 🍽️

- A **URL** is a web address, like \`https://example.com/shoes?id=42\`. It's what you type into the browser bar.
- The **client** is the thing asking: your web browser or an app. The diner.
- A **request** is the message the client sends: "give me this page". The order.
- A **server** is a computer, or the program on it, that receives requests and sends back answers. The kitchen.
- A **response** is the answer the server sends back. The plate.

Browsers and servers talk using **HTTP**: a fixed set of rules for how requests and responses are written, like the format of a restaurant order slip. Every HTTP response starts with a **status code**: a three-digit number saying what happened. You've probably met one:

| Status code | Meaning | Restaurant version |
|---|---|---|
| 200 OK | here's what you asked for | your plate |
| 201 Created | I made the new thing you asked for | "your table is booked" |
| 301 / 302 | it's somewhere else; go there | "that dish is at the other counter" |
| 404 Not Found | nothing here | "we don't serve that" |

A response can also carry **headers**: little labelled notes attached to it, such as \`Location: https://example.com/shoes\`, which says *where* to go.

Hold on to 301 and 302. They're the heart of this whole product. 🎯`,words:["URL","client","request","server","response","HTTP","status code","header"],quiz:{q:'A server replies "404". What does that mean?',options:["Nothing was found at that address","The request worked","Go to another address"],answer:0,why:'404 means Not Found. 200 means it worked, and 301 or 302 mean "go somewhere else".'}},{emoji:"↪️",title:"How a short link actually works",explain:{what:"A redirect is a response (301 or 302) telling the browser to go to another address. A shortener has a rare write path (create a link) and a busy read path (follow a link).",how:"On a click, the shortener looks up the code and replies with a redirect whose Location header holds the long URL; the browser then fetches the real page itself.",why:"Because links are created once but clicked many times, the read path needs most of the speed and reliability work, while the write path needs codes that never clash."},body:`A **redirect** is a response saying *"what you want is at this other address"*, with that address in a \`Location\` header. The browser follows it automatically, so the user barely notices. There are two kinds you must know:
- **301** means **"moved permanently"**.
- **302** means **"found, but temporarily elsewhere"**.

Now watch the two separate journeys in a shortener:

\`\`\`text
Create (rare):   [Your browser] --"shorten this long URL"--> [Shortener] --saves code->URL--> [Database]
                 [Your browser] <------- "sho.rt/2TX" ------ [Shortener]

Click (common):  [Friend's browser] --GET /2TX--> [Shortener] --look up 2TX--> [Database]
                 [Friend's browser] <-- 302, Location: https://example.com/shoes?id=42 --
                 [Friend's browser] --GET--> [example.com]   (the real page)
\`\`\`

(A **database** is a program that stores data permanently, like the cloakroom's ledger of ticket numbers and coats.)

Step by step, a click:
1. Your friend's browser asks the shortener for \`/2TX\`.
2. The shortener looks up 2TX and finds the long URL.
3. It replies **302** with \`Location:\` set to the long URL.
4. The browser goes to the real page by itself.

The shortener **never serves the real page**. It only answers "where does 2TX point?"

Each link is created **once** but clicked **many** times. So the click journey, called the **read path** (it only reads data), carries far more traffic than the create journey, the **write path** (it saves new data). The whole design follows from treating these two paths differently. ⚖️`,words:["redirect","database","read path","write path"],quiz:{q:"In the click journey, who actually fetches the real long page?",options:["The shortener, which then passes it on","The database","The friend's browser, after following the redirect"],answer:2,why:"The shortener only replies with a redirect. The browser reads the Location header and goes to the real page itself."}},{emoji:"🗣️",title:"Step 1: clarify the requirements",explain:{what:"Requirements are the agreed needs: functional (what it does) and non-functional (how fast, how reliable).",how:"Ask questions about features (aliases, expiry, analytics, deletion) and scale (links per day, clicks per link), then write two short lists on the board.",why:"The answers steer every later choice. Here they reveal the redirect must be fast and highly available, because a broken redirect breaks links on other people's sites."},body:`Never start drawing straight away. First agree **what** you're building. These agreed needs are called **requirements**. A sample exchange:

> **You:** The core is: given a long URL, return a short one, and visiting the short one redirects to the long one. Do users want **custom aliases** like \`sho.rt/my-party\`? Do links **expire**? Do we need **click analytics**? Can links be deleted?
>
> **Interviewer:** Custom aliases optional. Expiry optional, default never. Click counts would be nice.
>
> **You:** How many new links a day, and how often is each clicked?
>
> **Interviewer:** Say 100 million new links a day, about ten clicks per link.

Quick definitions: a **custom alias** is a short code the user chooses themselves. **Expiry** means the link stops working after a set date. **Analytics** means collecting and counting data about use, here "how many clicks did my link get?".

Now write the agreed scope in two lists:

- **Functional requirements** (what it *does*): create a short link, with optional custom alias and expiry; redirect; basic click counts.
- **Non-functional requirements** (how *well* it must do it): redirects must be **very fast** (under 100 milliseconds, a tenth of a second) and **highly available** (almost never down), because a broken redirect is a broken link printed on someone else's poster or website. Creating a link can be a little slower. Codes must be unique, and ideally **not guessable** in sequence.

Notice the lopsidedness: the redirect matters far more than the create. That will steer every decision. 🧭`,words:["requirements","custom alias","expiry","analytics","functional requirements","non-functional requirements","millisecond","highly available"],quiz:{q:"Which of these is a NON-functional requirement?",options:["Users can choose a custom alias","Redirects must answer in under 100 milliseconds","Users can see click counts"],answer:1,why:"Non-functional requirements describe how well the system works (speed, reliability). Aliases and click counts are features: functional requirements."}},{emoji:"🧮",title:"Step 2: estimate the numbers",explain:{what:"Rough numbers for the shortener: about 1,160 creates and 11,600 redirects per second (35,000 at peak), 500 bytes a link, 180 TB and 365 billion codes over ten years.",how:"Divide daily creates by 86,400 seconds, multiply by clicks per link for reads and by about 3 for peak; multiply links by bytes by days for storage.",why:"Each number drives a decision: read-heavy means a cache, 35,000 per second means more than one database, 180 TB means sharding, 365 billion sets the code length."},body:`Turn the agreed scale into numbers. A day has 86,400 seconds.

**Traffic:**

| What | Sum | Result |
|---|---|---|
| creates per second | 100,000,000 ÷ 86,400 | about **1,160** |
| redirects per second (average) | 1,160 × 10 clicks | about **11,600** |
| redirects at **peak** (busiest moment, about 3 × average) | 11,600 × 3 | about **35,000** |

**Size of one saved link** (counted in **bytes**: one byte holds about one letter):

| Piece | Bytes |
|---|---|
| code (7 characters) | 7 |
| long URL | about 200 |
| user id (a number naming the user) | 8 |
| two dates (created, expires) | 16 |
| plus database overhead | round up to **500** |

**Storage:**

| Step | Sum | Result |
|---|---|---|
| per day | 100,000,000 × 500 bytes | 50,000,000,000 bytes = **50 GB** (gigabytes, billions of bytes) |
| per year | 50 GB × 365 | about **18 TB** (terabytes, thousands of GB) |
| ten years | 18 TB × 10 | about **180 TB** |

**Codes needed in ten years:** 100,000,000 × 365 × 10 = **365 billion**.

**What the numbers decide:**
- Reads outnumber writes 10 to 1: the system is **read-heavy**.
- 35,000 reads a second is more than one database comfortably serves (roughly 10,000 simple reads a second).
- 180 TB won't fit on one database machine forever.
- Codes must be able to count past 365 billion. Remember that number. 📌`,words:["peak","byte","GB","TB","read-heavy"],quiz:{q:"Why does the 365 billion figure matter?",options:["It's the number of users","It's how many unique codes we must be able to make, which sets the code length","It's the storage in bytes"],answer:1,why:"100 million links a day for ten years needs 365 billion different codes. That number is what decides how many characters each code needs."}},{emoji:"📜",title:"Step 3: the API",explain:{what:"The API is the menu of requests the service accepts: POST /urls to create, GET /{code} to redirect, GET /urls/{code}/stats for counts.",how:"POST carries the long URL (and optional alias and expiry) in its body and gets back 201 with the short link; GET on a code gets back a 302 with a Location header.",why:"A tiny, clear API covers every requirement and gives you labels to point at while you design the create path and the redirect path."},body:'An **API** is the list of requests a service accepts and what each one returns: the menu. 📜 Each request has a type. The two you need:\n- **GET** means "fetch something" (just reading).\n- **POST** means "create something new".\n\nThe whole shortener API is three lines:\n\n```text\nPOST /urls          body {longUrl, alias?, expiresAt?}   -> 201 Created {shortUrl}\nGET  /{code}                                             -> 302 Found, Location: longUrl\nGET  /urls/{code}/stats                                  -> 200 OK {clicks}\n```\n\nLine by line:\n1. **`POST /urls`** creates a link. The **body** (the content carried inside the request) holds the long URL plus the optional extras; a `?` here means "optional". The reply is **201 Created** with the short link.\n2. **`GET /{code}`** is what a browser sends when someone clicks `sho.rt/2TX` (`{code}` stands for whatever code is there, like `2TX`). The reply is a **302** redirect with the long URL in the `Location` header.\n3. **`GET /urls/{code}/stats`** returns the click count with **200 OK**.\n\nWhy so small? Every extra call is something to build, secure and keep working. Three calls cover every requirement we agreed: create (with alias and expiry), redirect, and analytics. ✅\n\nIn the interview, write these three lines on the board, then point at them when you design each part: "the create path serves line 1; the redirect path serves line 2."',words:["API","GET","POST","body"],quiz:{q:"A friend clicks `sho.rt/2TX`. Which API call does their browser make?",options:["POST /urls","GET /urls/2TX/stats","GET /2TX"],answer:2,why:"Clicking a link sends GET for that code, and the server answers with a 302 redirect. POST /urls is for creating links; the stats call is for counts."}},{emoji:"🗂️",title:"Step 4: the data model",explain:{what:"The data model is one table, links, with code as the primary key plus long_url, user_id, created_at and an optional expires_at.",how:"Every redirect looks up a row by its primary key, the fastest lookup a database has. Click counts are kept elsewhere, not as a column updated on each click.",why:"Making the busiest lookup use the primary key keeps redirects fast, and keeping clicks out of the table stops every read from also becoming a write."},body:`Databases store data in **tables**: grids like a spreadsheet. Each **row** is one item (one link) and each **column** is one piece of information about it.

One main table:

\`\`\`text
links
  code        (primary key, up to 7-12 chars)
  long_url
  user_id
  created_at
  expires_at  (nullable)
\`\`\`

- The **primary key** is the column whose value uniquely identifies each row. No two rows can share a code. The database keeps primary keys organised so it can find a row by its key extremely fast, like finding a ticket number on a sorted rack.
- **Nullable** means the column is allowed to be empty: most links never expire, so \`expires_at\` is often blank.

Why is \`code\` the primary key? Because **every redirect looks up by code**. Using it as the primary key makes the busiest operation the fastest possible lookup. 🏎️

**Where do clicks go?** Not in this table! Tempting idea: add a \`clicks\` column and add 1 on every redirect. But then every **read** (a redirect) also becomes a **write** (saving the new count). At 35,000 clicks a second, the read path would be crushed by writes, and many clicks on the same popular link would all fight to change the same row.

Instead, each click becomes a small event sent to a separate counting system, which you'll see in step 5's big diagram. Keep the hot path read-only. 🧊`,words:["table","row","column","primary key","nullable"],quiz:{q:"Why not add a `clicks` column and add 1 on every redirect?",options:["Columns can't hold numbers","It turns every read into a write, overloading the busiest path","Primary keys can't be read"],answer:1,why:"35,000 redirects a second would each also save a new count, so the read path would become a write path. Click events go to a separate system instead."}},{emoji:"🦴",title:"Step 5: the skeleton design",explain:{what:"The first working design: browser to load balancer to stateless API servers to one database.",how:"Create: generate a code, insert a row, reply 201. Redirect: look up the code, reply 302 with Location, or 404 if missing or expired.",why:"Drawing a simple version that works first shows the flow clearly, and the estimates then show exactly where it breaks, which leads into the deep dives."},body:`**Version 1:**

\`\`\`text
[Browser] --> [Load balancer] --> [API servers (stateless)] --> [Database: links]
\`\`\`

- A **load balancer** is a traffic cop in front of several servers: it hands each incoming request to one of them, sharing the work (the **load**). If a server dies, it stops sending requests there.
- The servers are **stateless**: they remember nothing between requests. Everything important lives in the database. So **any** server can handle **any** request, and you can add more servers whenever traffic grows.

Walk both calls out loud, step by step:

**Create** (\`POST /urls\`):
1. The load balancer passes the request to any server.
2. The server generates a code (more on this soon).
3. It inserts a row: code, long URL, user, dates.
4. It replies **201** with \`sho.rt/<code>\`.

**Redirect** (\`GET /2TX\`):
1. The load balancer passes the request to any server.
2. The server looks up 2TX by primary key.
3. Found and not expired? Reply **302** with \`Location:\` the long URL.
4. Missing or expired? Reply **404** (not found).

This works for thousands of users. 👍 But at 35,000 redirects a second, one database will struggle, and we haven't said how codes are generated. Those are the two **deep dives** (zooming into one hard part in detail) interviewers always reach for. Let's take them one at a time.`,words:["load balancer","stateless","deep dive"],quiz:{q:"Why does it matter that the API servers are stateless?",options:["They never need a database","Any server can handle any request, so you can add servers as traffic grows","They store the links in their own memory"],answer:1,why:"Stateless servers keep nothing important themselves, so the load balancer can send any request to any of them and adding more servers just adds capacity."}},{emoji:"🔢",title:"Deep dive 1: how long must a code be?",explain:{what:"Base62 writes numbers using 62 symbols (0-9, a-z, A-Z), so short codes can count very high.",how:"Each character has 62 options and options multiply: 6 characters give about 56.8 billion codes, 7 give about 3.5 trillion.",why:"We need 365 billion codes over ten years. Six characters is too few; seven gives about ten times headroom, so seven is the right length."},body:`Codes should be short, so we use as many symbols as a URL can comfortably hold. **Base62** means writing numbers with **62 symbols** instead of the usual 10 digits:

\`\`\`text
0-9   (10 symbols)
a-z   (26 symbols)
A-Z   (26 symbols)
total: 10 + 26 + 26 = 62
\`\`\`

How many different codes does each length give? Each character has 62 options, and the options multiply, just like a bike lock with more dials:

| Length | Sum | Different codes |
|---|---|---|
| 1 | 62 | 62 |
| 2 | 62 × 62 | 3,844 |
| 3 | 62 × 62 × 62 | 238,328 |
| 6 | 62 multiplied together 6 times | about **56.8 billion** |
| 7 | 62 multiplied together 7 times | about **3.5 trillion** 🤯 |

We need **365 billion** codes for ten years.
- 6 characters give 56.8 billion: **too few**. We'd run out in under two years.
- 7 characters give 3.5 trillion: **plenty**, about ten times more than needed. That spare room is called **headroom**.

Compare ordinary digits: 7 digits (0-9) give only 10 million codes. Using letters too makes codes vastly roomier at the same length. That's the whole reason for base62.

So: **seven base62 characters**. Now, how do we actually make a unique one each time? Most approaches start from a unique **number** and convert it to base62, so let's learn that conversion first.`,words:["base62","character","headroom"],quiz:{q:"Why is 6 base62 characters not enough for ten years at 100 million links a day?",options:["6 characters give about 56.8 billion codes, but we need 365 billion","6 characters can't include capital letters","Browsers reject 6-character links"],answer:0,why:"62 multiplied six times is about 56.8 billion, far below the 365 billion needed. Seven characters give about 3.5 trillion, enough with room to spare."}},{emoji:"🐍",title:"Turning a number into base62: the code",explain:{what:"A Python function that converts a whole number into its base62 code, such as 11157 into 2TX.",how:"Repeatedly divide by 62 with divmod; each remainder picks the next symbol from the alphabet, right to left; finally reverse the symbols and glue them together.",why:"Most code-generation approaches start from a unique number, so this conversion is what turns that number into a short, URL-friendly code."},body:'Here\'s the conversion in **Python** (a programming language that reads almost like English).\n\n```python\nALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"\n\ndef to_base62(n):\n    if n == 0:\n        return ALPHABET[0]\n    chars = []\n    while n > 0:\n        n, remainder = divmod(n, 62)\n        chars.append(ALPHABET[remainder])\n    return "".join(reversed(chars))\n\nprint(to_base62(11157))   # 2TX\n```\n\nLine by line:\n- `ALPHABET = "..."` makes a **variable** (a named box holding a value) containing a **string** (a piece of text) of all 62 symbols. Positions count from 0: position 0 is `"0"`, position 10 is `"a"`, position 36 is `"A"`, position 61 is `"Z"`. `ALPHABET[59]` means "the symbol at position 59".\n- `def to_base62(n):` starts a **function** (a named, reusable recipe) taking one input, the number `n`.\n- `if n == 0:` handles zero specially (`==` means "is equal to"): `return` hands back `"0"` straight away. Without this, zero would produce empty text.\n- `chars = []` makes an empty **list** (an ordered collection) to collect symbols.\n- `while n > 0:` is a **while loop**: repeat the indented lines as long as `n` is above zero.\n- `divmod(n, 62)` divides and gives back **two** numbers at once: how many whole 62s fit in `n` (that becomes the new `n`) and what\'s left over, the **remainder** (0 to 61). The remainder is the next base62 symbol, starting from the **rightmost**.\n- `chars.append(...)` adds that symbol to the end of the list.\n- Because symbols arrive right to left, `reversed(chars)` flips them into reading order, and `"".join(...)` glues them into one string.\n- `print` shows the result: `2TX`.\n\nIt\'s exactly how you\'d split seconds into hours, minutes and seconds by repeated dividing by 60, just with 62. ⏱️',words:["Python","variable","string","function","def","if","return","list","while loop","divmod","remainder","append","reversed","join","print"],quiz:{q:"Why does the function reverse `chars` at the end?",options:["To make the code harder to guess","Because remainders produce the symbols from right to left","Because Python lists are stored backwards"],answer:1,why:"The first remainder is the rightmost symbol, the next is second from the right, and so on. Reversing puts them in normal reading order."}},{emoji:"🧭",title:"Trace: 11157 becomes 2TX",explain:{what:"A hand trace of converting 11157 to base62, plus a check that 2TX really equals 11157.",how:"Divide by 62 three times, keeping remainders 59, 55 and 2 (symbols X, T, 2), then reverse to get 2TX. Check: 2 × 62 × 62 + 55 × 62 + 59 = 11,157.",why:"Tracing a small example by hand proves the code is right and is exactly the kind of step-by-step working interviewers want to see."},body:`Let's run \`to_base62(11157)\` by hand. Every step, every number.

| Step | n before | divmod(n, 62) | Remainder symbol | chars so far |
|---|---|---|---|---|
| 1 | 11157 | (179, 59) | ALPHABET[59] = X | X |
| 2 | 179 | (2, 55) | ALPHABET[55] = T | X, T |
| 3 | 2 | (0, 2) | ALPHABET[2] = 2 | X, T, 2 |
| end | 0 | loop stops | | reversed: **2TX** |

Where do those divmod numbers come from?
- Step 1: 62 × 179 = 11,098, and 11,157 − 11,098 = **59** left over. So 179 whole 62s, remainder 59.
- Step 2: 62 × 2 = 124, and 179 − 124 = **55**. So 2 whole 62s, remainder 55.
- Step 3: 2 is smaller than 62, so 0 whole 62s, remainder **2**. Now n is 0 and the loop stops.

And the symbols: positions 0 to 9 are digits, 10 to 35 are a to z, 36 to 61 are A to Z. Position 55 is the 20th capital (55 − 36 = 19, counting from 0), which is **T**. Position 59 is 59 − 36 = 23, which is **X**.

**Check it backwards**, the way you'd check 2 hours 55 minutes 59 seconds:

> 2 × 62 × 62 + 55 × 62 + 59 = 7,688 + 3,410 + 59 = **11,157** ✅

So the number 11,157 and the code \`2TX\` are two ways of writing the same thing. Give each link a unique number, and it gets a unique code. 🎉`,quiz:{q:"Using the same steps, what is 3,845 in base62? (Hint: 3845 = 62 × 62 + 1)",options:["101","1Z","62"],answer:0,why:"3845 divmod 62 = (62, 1): symbol 1. 62 divmod 62 = (1, 0): symbol 0. 1 divmod 62 = (0, 1): symbol 1. Reversed: 101. Check: 1 × 62 × 62 + 0 + 1 = 3,845."}},{emoji:"🌀",title:"Option A: hash the long URL",explain:{what:"Hashing the URL means running it through a hash function (such as SHA-256), converting to base62 and keeping the first 7 characters as the code.",how:"Because truncated hashes can collide, every create must check the database for the code; on a collision, add a salt (extra characters) and hash again.",why:"It needs no shared counter, but costs an extra database read on every create plus retries, and gives the same code to the same URL unless salted."},body:`Now: where does each link's unique number come from? There are four common answers. Here's the first.

A **hash function** turns any input into a fixed-size scrambled number. The **same input always gives the same output**, but a tiny change to the input gives a totally different output. Think of a blender that always turns the same fruit into the same smoothie. 🥤 A popular one is **SHA-256**. Using a hash function is called **hashing**.

**The plan:**
1. Hash the long URL with SHA-256.
2. Convert the result to base62.
3. Keep the first 7 characters. Chopping a value short like this is called **truncating**.

**The good:** simple, and no shared counter to coordinate between servers.

**The catch: collisions.** A **collision** is two *different* inputs giving the *same* output. A full SHA-256 output almost never collides, but once you **truncate** it to 7 characters, collisions become possible. So every create must:
1. read the database to check whether that code is already taken;
2. if it is, add a **salt** (some extra characters, like the user id or a retry number) to the URL and hash again;
3. repeat until the code is free.

\`\`\`text
hash("example.com/shoes")          -> ...2TXq9a  -> keep "2TXq9a1"  (taken by another URL!)
hash("example.com/shoes" + "#1")   -> ...k8PzQ3  -> keep "k8PzQ3m"  (free, use it)
\`\`\`

That extra database read on **every** create, plus the occasional retry, is the weakness. 🐌

**Another quirk:** two users shortening the same URL get the same code (same input, same output), unless you salt with the user id. Sometimes that's wanted, often not.`,words:["hash function","SHA-256","hashing","truncating","collision","salt"],quiz:{q:"Why does hashing need a collision check on every create?",options:["Because the hash changes every time you run it","Because truncating to 7 characters means two different URLs can get the same code","Because base62 can't store hashes"],answer:1,why:"A hash always gives the same output for the same input, but cutting it to 7 characters leaves few enough options that different URLs can clash. So you must check and re-salt."}},{emoji:"🔢",title:"Option B: a database counter",explain:{what:"A database counter gives each link the next auto-increment number (1, 2, 3...), which is converted to base62.",how:"Every create asks one shared counter for its next value, then converts that number to base62.",why:"It's guaranteed unique, but codes come out in sequence (guessable), and the single counter is a bottleneck for writes and a single point of failure."},body:`**The plan:** let the database count. Most databases can give each new row an **auto-increment** id: 1, 2, 3, 4... automatically. Convert that number to base62 and you have a code.

\`\`\`text
row 11157 -> base62 -> 2TX
row 11158 -> base62 -> 2TY
row 11159 -> base62 -> 2TZ
\`\`\`

**The good:** every number is used once, so codes are **guaranteed unique**. No collision check needed. ✅

**Two weaknesses:**

1. **Guessable codes.** The codes come out in sequence. Anyone who gets \`2TX\` can try \`2TY\`, \`2TZ\`, and so on, and walk through **everyone's** links, including private ones like shared documents. 🕵️
2. **One counter for everyone.** Every create, on every server, must ask that one counter for the next number. So:
   - it's a **bottleneck**: the narrow neck of a bottle that limits how fast everything can flow. All creates queue up behind it.
   - it's a **single point of failure**: one component whose death stops everything. If the counter's machine dies, nobody can create links.

Picture a deli where every customer in the city must take a ticket from **one** ticket machine in one shop. Fair and unique, yes. But the line is enormous, and if the machine breaks, nobody gets served. 🎟️

So the counter is correct but doesn't scale. Can we keep its uniqueness while removing the bottleneck? Yes: options C and D.`,words:["auto-increment","bottleneck","single point of failure"],quiz:{q:"What are the two weaknesses of a single database counter?",options:["Codes can collide and are too long","Codes are guessable in sequence, and one counter bottlenecks all creates","It needs a hash function and a salt"],answer:1,why:"Counters never collide, but sequential codes let people guess other links, and every server waiting on one counter limits speed and creates a single point of failure."}},{emoji:"📦",title:"Option C: pre-allocated ranges",explain:{what:"Pre-allocated ranges give each server its own block of numbers (say, a million) to hand out locally.",how:"A server asks a coordinator for a block once, counts through it locally for each create, and asks for a new block when it runs out. Optionally it scrambles each number with a secret reversible shuffle before converting.",why:"Uniqueness is guaranteed without asking anyone on each create, so there's no bottleneck or per-request single point of failure. Skipped numbers after a crash don't matter with 3.5 trillion codes."},body:`**The idea:** keep the counter's uniqueness, but hand out numbers **in big blocks** instead of one at a time.

A small coordination service (it could just be a single database table) gives each API server its own **range** of numbers:

\`\`\`text
Coordinator:  next free block starts at 3,000,001

API server 1:  numbers 1         ... 1,000,000   (counting locally: at 412,907)
API server 2:  numbers 1,000,001 ... 2,000,000   (counting locally: at 1,388,120)
API server 3:  numbers 2,000,001 ... 3,000,000   (counting locally: at 2,000,555)
\`\`\`

Step by step:
1. When a server starts, it asks the coordinator for a block of a million numbers.
2. For each create, it takes the next number **from its own block, locally**: no talking to anyone. ⚡
3. When its block runs out, it asks for another block.

So the coordinator is asked once per **million** creates instead of once per create. **No coordination per request.** The bottleneck is gone.

**What if a server crashes halfway through its block?** The unused rest of the block is simply skipped. Wasteful? With 3.5 trillion possible codes, losing a few hundred thousand doesn't matter at all.

**Still guessable?** Within a block, yes: numbers go up one at a time. If that matters, **scramble** each number with a fixed, secret, reversible shuffle before converting to base62. Different numbers still give different results (it's reversible, so no two can clash), but neighbours no longer look like neighbours.

A city-wide deli again: each shop gets its own roll of a million tickets. Unique everywhere, and nobody waits for a central machine. 🎟️🎟️🎟️`,words:["pre-allocated range","coordination"],quiz:{q:"Server 2 crashes after using 300,000 numbers from its block of a million. What happens to the rest?",options:["Another server must reuse them, or codes will run out","The whole system stops until server 2 returns","They're simply skipped; with 3.5 trillion codes that waste doesn't matter"],answer:2,why:"Reusing them risks duplicates if server 2 had handed some out. Skipping is safe, and 700,000 unused numbers is nothing next to 3.5 trillion."}},{emoji:"🗝️",title:"Option D: a key generation service, and which to choose",explain:{what:"A key generation service (KGS) pre-generates random unique codes into an unused-keys table and hands batches to servers.",how:"Servers take a batch of codes, the KGS marks them used, and each server hands them out locally. Custom aliases are inserted as the primary key, so duplicates are rejected.",why:"Codes are random (unguessable), there's no collision check on create, and it can be replicated, so it fixes both the counter's and the hash's weaknesses."},body:`**The idea:** generate codes **ahead of time**, randomly.

A separate **key generation service** (often shortened to **KGS**) fills an "unused keys" table with random, unique 7-character codes before anyone needs them. Step by step:
1. In the background, the KGS creates random codes, skipping any already in the table, and stores them as **unused**.
2. When an API server needs codes, it takes a **batch** (a group handled together), say 1,000 codes.
3. The KGS marks those 1,000 as **used**, so nobody else gets them.
4. The API server hands them out locally, one per create.

**The good:**
- Codes are **random**, so they're not guessable. 🔐
- No collision check on the create path: uniqueness was checked in advance.
- The service can be **replicated** (copied onto several machines) so it isn't a single point of failure.

**Comparing all four:**

| Option | Unique? | Guessable? | Per-create cost | Weakness |
|---|---|---|---|---|
| A: hash | needs a check | no | extra read + retries | collisions, salting |
| B: counter | yes | **yes** | ask one counter | bottleneck, single point of failure |
| C: ranges | yes | within a block (unless scrambled) | none | wasted numbers on crash (harmless) |
| D: KGS | yes | no | none | an extra service to run |

**What to say:** *"I'd lead with C or D. Both avoid a collision check on every write and avoid one hot counter. I'd pick D if unguessable codes matter, C if simplicity matters."*

**Custom aliases** are handled separately: insert the row with the alias as the primary key. The database refuses a second row with the same primary key, so a taken alias is rejected automatically. ✋`,words:["key generation service","batch","replicated"],quiz:{q:"Which approach gives unguessable codes with no collision check on each create?",options:["Option B: database counter","Option D: key generation service","Option A: hashing"],answer:1,why:"The KGS makes random codes in advance and guarantees uniqueness before handing them out. The counter is guessable; hashing needs a collision check every time."}},{emoji:"⚡",title:"Deep dive 2: cache the hot codes first",explain:{what:"A cache for hot codes keeps popular code-to-URL pairs in a fast in-memory store like Redis, in front of the database.",how:"Each redirect checks Redis first. On a hit it replies immediately; on a miss it reads the database, saves the result in Redis and replies. Size it to the hot 20 percent: about 10 GB.",why:"Reads dominate and a small set of hot codes gets most clicks, so a cheap cache absorbs most traffic. Links rarely change, so staleness is barely a concern."},body:`Redirects are the **hot path**: the busiest, most important route through the system. About 35,000 a second at peak, and they must stay fast and available, because every broken redirect is a broken link somewhere else on the internet. We scale it in a deliberate order, **cheapest first**.

**Step 1: a cache.** A **cache** is a small, very fast store of popular data, kept in memory (the computer's fast working space), so most requests skip the slower database. Ready-made sandwiches at the till. 🥪 A popular cache program is **Redis**.

Why does it work so well here? Links follow the **80/20 rule**: roughly 20 percent of items get 80 percent of the requests. Today's viral link gets millions of clicks; most links get a handful.

How a redirect uses the cache:
1. Look up the code in Redis.
2. Found (a **cache hit**)? Reply 302 immediately. ⚡
3. Not found (a **cache miss**)? Read the database, store the answer in Redis for next time, then reply.

**How big?** A day of new links is 50 GB. The hot 20 percent: 50 GB × 0.2 = **10 GB**. One cache server holds that comfortably.

**Will the cache go out of date?** Barely. Links almost never change after creation. When a link is deleted or expires, just remove its code from the cache.

Why cache **first**? Because reads dominate (10 to 1), and a small set of hot codes takes most clicks, so a modest, cheap cache absorbs most of the traffic before you touch the database at all.`,words:["hot path","cache","memory","Redis","80/20 rule","cache hit","cache miss"],quiz:{q:"Why is a cache the FIRST step in scaling redirects?",options:["Because it makes creates faster","Because reads dominate and a small set of hot codes gets most clicks, so a small cache absorbs most traffic cheaply","Because the database can't store codes"],answer:1,why:"With 10 reads per write and the 80/20 pattern, a 10 GB cache catches most redirects. It's the cheapest, biggest win before replicas or sharding."}},{emoji:"📚",title:"Then replicas, then shards",explain:{what:"After the cache, add read replicas to share the remaining reads, then shard the table by code when it outgrows one machine.",how:"Replicas copy the primary and answer cache misses. Sharding hashes each code to pick one machine; since every lookup is by code, each request touches exactly one shard.",why:"Each step costs more than the last, so you take them in order of cost. Redirects choose availability, so a replica a second behind is fine."},body:`**Step 2: read replicas.** Cache misses still reach the database. A **replica** is a copy of the database on another machine. Make several, and send redirect lookups to them. The **primary** (the main copy) handles creates, and copies every change out to the replicas.

\`\`\`text
creates --> [Primary] --copies--> [Replica 1] [Replica 2] [Replica 3] <-- redirect lookups (misses)
\`\`\`

Now 3 replicas share the misses. Need more reading power? Add another replica.

A replica may be a second behind the primary. The effect: a brand-new link might show 404 for a moment. That's acceptable: we choose **availability** (always answer) over **consistency** (always the very latest) for redirects.

**Step 3: shard by code.** Eventually 180 TB outgrows one machine, or creates outgrow one primary. **Sharding** means splitting the table across several machines, each holding one slice, called a **shard**. Like a phone book split into volumes. 📚

Which slice does a link go in? **Hash the code** to pick a shard:

\`\`\`text
hash("2TX") -> 7  -> 7 mod 4 = 3 -> shard 3
hash("k8P") -> 10 -> 10 mod 4 = 2 -> shard 2
\`\`\`

(\`mod\` means "the remainder after dividing": 7 ÷ 4 leaves 3.)

Why is this one of the **friendliest** sharding problems there is? Because **every** lookup is by code. Each request goes to exactly **one** shard; you never have to ask several shards and combine answers. 😌

**The order matters: cache, then replicas, then shards.** Sharding is the most expensive and complicated step, so do it last, only when the numbers demand it.`,words:["replica","primary","availability","consistency","sharding","shard","mod"],quiz:{q:"Why is sharding by code especially easy for a URL shortener?",options:["Because codes are short","Because every lookup is by code, so each request goes to exactly one shard","Because shards don't need hash functions"],answer:1,why:"When every request carries the shard key (the code), the system always knows which single shard to ask. Nothing ever has to combine answers from several shards."}},{emoji:"🌍",title:"The full design: regions and analytics",explain:{what:"The finished design: multiple regions, stateless servers, a cache, replicas, shards by code, and click counting through a queue.",how:"A global load balancer sends users to the nearest region; redirects use cache then replicas; creates use ranges or the KGS and the right shard; each click is a queue message counted later by workers.",why:"Regions cut distance delays, and asynchronous counting keeps the redirect fast while still providing analytics a few seconds late."},body:`**Step 4: go multi-region.** A **region** is a group of data centres (buildings full of servers) in one part of the world. Put API servers and caches in several regions, behind a **global load balancer** that sends each user to the nearest one. A click in Sydney is answered in Sydney, not across an ocean. 🌏

**Analytics without slowing redirects.** We still need click counts, but we promised to keep the hot path read-only. So:
1. On each redirect, the API server drops a tiny "click on code X" message on a **queue** (a waiting line of tasks for later) and replies **immediately**.
2. Background **workers** (programs that pick tasks off the queue) count clicks in batches.
3. They update a separate **counter store**.

This is **asynchronous**: the counting happens later, not while the user waits. Counts are a few seconds behind, which nobody minds.

\`\`\`text
                        [Global load balancer]
                                 |
                      [Load balancer, per region]
                                 |
                    [API servers (stateless) x N]
                       |                 |
               (redirect)                (create: code from range/KGS)
                       v                 v
                [Redis cache]      [Shard router: hash(code)]
                       | miss            |
                       v                 v
          [Read replicas] <--copy-- [Primary shard 1..K]
                       \\
                        click event --> [Queue] --> [Analytics workers] --> [Counter store]
\`\`\`

Read it top to bottom: users reach the nearest region; a stateless server handles the request; redirects check the cache, then replicas; creates take a code from a range or the KGS and go to the right primary shard; clicks flow off to the side through the queue. Every box is justified by a number from step 2. 🎯`,words:["region","global load balancer","queue","worker","asynchronous"],quiz:{q:"Why send click events to a queue instead of updating a counter during the redirect?",options:["So the redirect can reply immediately while counting happens later","Because queues are more accurate than databases","Because counters can't be updated"],answer:0,why:"Updating a counter on the hot path turns every read into a write. Dropping an event on a queue is quick; workers count in batches, a few seconds behind."}},{emoji:"🔀",title:"301 or 302? The question saved for last",explain:{what:"301 means moved permanently and is remembered by browsers; 302 means temporarily elsewhere and is asked for every time.",how:"With 301, after the first click the browser skips your server and goes straight to the long URL. With 302, every click passes through your server.",why:"It's a trade-off between server load and visibility: 302 lets you count every click (analytics), 301 reduces load but undercounts."},body:`Interviewers love ending with this. Both redirect the browser. The difference is **what the browser remembers**.

**301, "moved permanently":**
1. First click: the browser asks your server and gets 301 to the long URL.
2. The browser **remembers** (caches) that answer, because it's permanent.
3. Next click on that short link: the browser jumps straight to the long URL **without contacting your servers at all**. 🙈

**302, "found, temporarily elsewhere":**
1. Every click: the browser asks your server, gets 302, follows it.
2. Nothing is remembered, because it's temporary.

Trace one person clicking the same link 5 times:

| Click | 301: reaches your server? | 302: reaches your server? |
|---|---|---|
| 1 | ✅ | ✅ |
| 2 | ❌ (browser remembered) | ✅ |
| 3 | ❌ | ✅ |
| 4 | ❌ | ✅ |
| 5 | ❌ | ✅ |
| **clicks you can count** | **1** | **5** |

So the trade-off is **server load versus visibility**:
- **301:** less load for you, slightly faster for the user, but you **never see repeat clicks**, so analytics undercount.
- **302:** every click comes through and can be counted, at the cost of more load.

Our customer wants click counts, so we choose **302**. If analytics weren't required, **301** would cut load.

A real-world symptom: a marketing customer complains that your click counts are far lower than their own visitor numbers. Diagnosis: you're returning 301s. 🕵️`,words:["301","302"],quiz:{q:"A customer wants accurate click analytics. Which redirect should you return?",options:["302, so every click passes through your server and is counted","301, because it's faster","404, to force a refresh"],answer:0,why:"Browsers remember a 301 and skip your server on repeat clicks, so you'd miss them. A 302 brings every click through, so it can be counted."}},{emoji:"🧯",title:"Bottlenecks and trade-offs",explain:{what:"The known weak spots of the design (cold cache, expiry, abuse, replica lag) and the usual fix for each.",how:"Warm the cache after a restart; delete expired links with a background job plus a lazy check on each redirect; rate-limit creates and check a blocklist; accept brief staleness on redirects.",why:"Naming weaknesses before the interviewer does shows mature judgement, and redirects deserve extra protection because their failure breaks links all over the internet."},body:`A good design ends by naming its weak spots and how you'd handle each.

**1. Cache restart.** If the cache restarts empty, every redirect suddenly hits the database at once. 😱 Fixes: size replicas to survive the surge briefly, and **warm the cache** (fill it with recent popular codes before or right after it comes back).

**2. Expiry.** Two ways to deal with expired links, best used together:
- a **background job** (a program that runs on a schedule, away from users) that deletes expired rows;
- **lazy deletion**: each redirect checks \`expires_at\`, and if the link has expired, replies 404, without waiting for the job.

**3. Abuse.** People shorten links to scams. Fixes: **rate-limit** creates (cap how many links one user can make per minute) and check every URL against a **blocklist** (a list of known bad sites).

**4. Consistency choice.** Redirects choose **availability**: a replica a second behind just means a brand-new link might 404 for a second. Creates need the uniqueness guarantee, which the ranges or key service provide.

**5. The cost of failure.** A shortener's outage isn't just your outage. Every poster, email and post containing your links breaks at once. That's why the redirect path gets the cache, replicas, multiple regions, and no single point of failure. 🛡️

| Weak spot | Fix |
|---|---|
| cold cache | replicas sized for surges; warm the cache |
| expired links | background job + lazy 404 check |
| malicious links | rate limits + blocklist |
| replica lag | accept a brief 404 on brand-new links |`,words:["warm the cache","background job","lazy deletion","rate-limit","blocklist"],quiz:{q:"A link expired an hour ago but the cleanup job hasn't run yet. What does lazy deletion do on the next click?",options:["Redirects to the long URL anyway","Checks expires_at, sees it has passed, and replies 404","Deletes the whole table"],answer:1,why:"Lazy deletion checks the expiry time on each redirect, so an expired link returns 404 immediately, even before the background job removes the row."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Starting with the code generator.** It's the fun part, so beginners skip requirements and estimates. But without the 365 billion figure you can't justify seven characters. Fix: requirements, estimate, then design.
2. **Hashing without a collision plan.** Truncated hashes collide. Fix: always say how you detect and resolve a collision (check, then salt and rehash), or choose an approach that avoids collisions.
3. **One global counter.** Simple, but a single point of failure and a bottleneck, and its codes are guessable. Fix: pre-allocated ranges or a key generation service.
4. **Counting clicks in the links table.** Turns every read into a write. Fix: send click events to a queue and count them asynchronously.
5. **Sharding before adding a cache.** Sharding is the most expensive step. Fix: cache, then replicas, then shards, in that order.
6. **Forgetting the redirect status.** Not mentioning 301 versus 302 misses the analytics trade-off. Fix: volunteer it before you're asked.
7. **Treating the redirect as unimportant.** It's the product! A broken redirect is a broken link on someone else's site. Fix: say "fast and highly available" when you state requirements.`,quiz:{q:`A candidate's first move is: "I'll shard the database across 50 machines." What's the problem?`,options:["Nothing, sharding is always first","50 is too few","They skipped the cheaper steps: cache hot codes, then add replicas, and only shard when the numbers demand it"],answer:2,why:"Sharding is the most expensive and complex step. A cache absorbs most reads cheaply and replicas take the rest, so sharding comes last."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Pacing.** Draw the skeleton quickly (5 minutes), then spend most of your time on the **code-generation deep dive**: present at least two options with their weaknesses, and choose one. 🎯

**When asked "make it work for 100 million users",** go left to right: cache → replicas → shard by code → multiple regions → asynchronous analytics. Name the number that justifies each step.

**Volunteer 301 versus 302** before you're asked. It shows you thought about what the customer actually wants.

**Sample lines to say out loud:**
> *"Seven base62 characters give about 3.5 trillion codes, ten times the 365 billion we need over ten years."*
> *"Hashing needs a collision check on every create; a single counter is guessable and a bottleneck. I'd lead with pre-allocated ranges, or a key generation service if codes must be unguessable."*
> *"I'd return 302 because the customer wants click counts; 301 would hide repeat clicks."*

**Follow-ups to expect:**

| They ask | You answer |
|---|---|
| "What if two people shorten the same URL?" | separate codes, or the same one if de-duplicating by URL and user is a requirement |
| "How do you stop people guessing links?" | random keys from the KGS, or a scrambled counter |
| "What if the cache dies?" | fall through to replicas, which are sized for it; warm the cache back up |
| "Traffic grows to 50,000 reads a second?" | cache hot codes, then replicas, then shard by code; keep redirects fast and available |`,quiz:{q:"Traffic reaches 50,000 redirects per second. What's the strongest answer?",options:['"Cache hot codes in Redis first, add read replicas for misses, then shard by code if data or writes outgrow one machine, keeping redirects fast and available."','"Buy a bigger database."','"Switch all redirects to 404."'],answer:0,why:"It scales in order of cost, gives a reason for each step, and keeps the key requirement (fast, available redirects) in view."}},{emoji:"🏁",title:"Recap: your shortener, start to finish",body:`You can now design a URL shortener from scratch:

- 🗣️ **Clarify first:** create, redirect, optional alias and expiry, click analytics. Redirects must be **fast and highly available**, because a broken redirect breaks someone else's link.
- 🧮 **Estimate:** 100 million creates a day ≈ 1,160 writes and 11,600 reads per second (35,000 at peak); 500 bytes a link; 180 TB and **365 billion codes** over ten years.
- 📜 **API:** \`POST /urls\` → 201; \`GET /{code}\` → 302 with Location; \`GET /urls/{code}/stats\` → 200.
- 🗂️ **Data:** one table, code as primary key; clicks kept out of it.
- 🔢 **Seven base62 characters** give about **3.5 trillion** codes, ten times what we need.
- 🌀 **Hashing** needs a collision check and salting; 🔢 a **counter** is unique but guessable and a bottleneck; 📦 **ranges** or 🗝️ a **key generation service** fix both.
- ⚡ **Scale reads in order:** cache hot codes, then read replicas, then shard by code, then multiple regions.
- 📨 **Count clicks through a queue**, asynchronously, never on the hot path.
- 🔀 **301** is remembered by browsers and hides repeat clicks; **302** sees every click. Pick 302 for analytics.

Next up: the **✅ Check** step. You'll explain three of these choices out loud. You've got this! 🎉`,quiz:{q:"Last one! Which pairing is right?",options:["Hashing: guaranteed unique. Counter: needs collision checks","Hashing: needs collision checks. Counter: unique but guessable and a bottleneck","Both are perfect at scale"],answer:1,why:"Truncated hashes can collide, so they need checks and salting. Counters never collide but produce sequential, guessable codes from one bottlenecked source."}}],glossary:[{term:"URL shortener",meaning:"A service that turns a long web address into a short code and sends anyone who visits the short link on to the original."},{term:"system design interview",meaning:"A job interview where you plan, out loud, the machines and programs behind an app and explain your choices."},{term:"URL",meaning:"A web address, the text you type into a browser bar, like https://example.com/shoes."},{term:"client",meaning:"The thing that asks for something: a web browser or an app."},{term:"request",meaning:"A message a client sends to a server asking for something, like a web page."},{term:"server",meaning:"A computer, or the program on it, that receives requests and sends back answers."},{term:"response",meaning:"The answer a server sends back after a request."},{term:"HTTP",meaning:"The set of rules browsers and servers use to write requests and responses to each other."},{term:"status code",meaning:"A three-digit number at the start of every HTTP response saying what happened, like 200 (OK) or 404 (not found)."},{term:"header",meaning:"A labelled note attached to a request or response, like Location: https://example.com, which says where to go."},{term:"redirect",meaning:"A response telling the browser that what it wants is at another address, which the browser then visits automatically."},{term:"database",meaning:"A program that stores data permanently and lets you look it up and change it later."},{term:"read path",meaning:"The route a request takes when it only fetches data. For a shortener: following a short link."},{term:"write path",meaning:"The route a request takes when it saves new data. For a shortener: creating a short link."},{term:"requirements",meaning:"The agreed list of what a system must do and how well it must do it."},{term:"custom alias",meaning:"A short code the user picks themselves, like sho.rt/my-party."},{term:"expiry",meaning:"A date after which a link stops working."},{term:"analytics",meaning:"Collecting and counting data about how something is used, like how many clicks a link got."},{term:"functional requirements",meaning:"What the system does: its features, like creating links and redirecting."},{term:"non-functional requirements",meaning:"How well the system must work: speed, reliability, security."},{term:"millisecond",meaning:"A thousandth of a second, written ms."},{term:"highly available",meaning:"Almost never down: the service answers nearly all the time."},{term:"peak",meaning:"The busiest moment of the day, usually 2 to 5 times the average traffic."},{term:"byte",meaning:"A tiny unit of data, enough to store about one letter."},{term:"GB",meaning:"Gigabyte: about a billion bytes."},{term:"TB",meaning:"Terabyte: about a trillion bytes, or a thousand gigabytes."},{term:"read-heavy",meaning:"Getting many more reads (fetching data) than writes (saving data)."},{term:"API",meaning:"The list of requests a service accepts and what each one returns, like a restaurant menu."},{term:"GET",meaning:"The HTTP request type for fetching something without changing it."},{term:"POST",meaning:"The HTTP request type for creating something new."},{term:"body",meaning:"The content carried inside a request or response, like the long URL being shortened."},{term:"table",meaning:"A grid of data in a database, like a spreadsheet: rows are items, columns are pieces of information."},{term:"row",meaning:"One item in a database table, such as one short link."},{term:"column",meaning:"One piece of information stored for every row, such as long_url."},{term:"primary key",meaning:"The column whose value uniquely identifies each row. The database finds rows by it very fast."},{term:"nullable",meaning:"Allowed to be empty. A nullable column can have no value in some rows."},{term:"load balancer",meaning:"A traffic cop in front of several servers that hands each request to one of them, sharing the load."},{term:"stateless",meaning:"Remembering nothing between requests, so any server can handle any request."},{term:"deep dive",meaning:"Zooming in on one hard part of a design and working through it in detail."},{term:"base62",meaning:"Writing numbers with 62 symbols (0-9, a-z, A-Z) instead of 10 digits, so codes stay short."},{term:"character",meaning:"A single letter, digit or symbol in a piece of text."},{term:"headroom",meaning:"Spare capacity beyond what you currently need."},{term:"Python",meaning:"A programming language (words and rules for instructing a computer) that reads almost like English."},{term:"variable",meaning:"A named box in a program that holds a value, like ALPHABET."},{term:"string",meaning:'A piece of text in a program, written in quotes, like "2TX".'},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back a result."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"if",meaning:'The Python word for "only do the indented lines when this is true".'},{term:"return",meaning:"Inside a function, hands the result back and stops the function."},{term:"list",meaning:"An ordered collection of items in Python, written with square brackets []."},{term:"while loop",meaning:"Code that keeps repeating its indented lines as long as a condition is true, like while n > 0:"},{term:"divmod",meaning:"A Python tool that divides and gives back two numbers: how many times it fits, and the remainder."},{term:"remainder",meaning:"What's left over after dividing: 11 divided by 4 is 2 with remainder 3."},{term:"append",meaning:'Add an item to the end of a list: chars.append("X").'},{term:"reversed",meaning:"A Python tool that gives the items of a list in the opposite order."},{term:"join",meaning:'A Python tool that glues a list of pieces of text into one: "".join(["2", "T"]) gives "2T".'},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"hash function",meaning:"A recipe that turns any input into a fixed-size scrambled number. The same input always gives the same output."},{term:"SHA-256",meaning:"A widely used hash function that produces a very long scrambled number."},{term:"hashing",meaning:"Running something through a hash function."},{term:"truncating",meaning:"Chopping something short, like keeping only the first 7 characters."},{term:"collision",meaning:"Two different inputs that produce the same output, such as two URLs getting the same code."},{term:"salt",meaning:"Extra characters added to an input before hashing, so it produces a different output."},{term:"auto-increment",meaning:"A database feature that gives each new row the next number automatically: 1, 2, 3 and so on."},{term:"bottleneck",meaning:"The narrowest point that limits how fast everything can flow, like the neck of a bottle."},{term:"single point of failure",meaning:"One component whose failure stops the whole system."},{term:"pre-allocated range",meaning:"A block of numbers handed to one server in advance, so it can use them without asking anyone."},{term:"coordination",meaning:"Machines checking with each other, or with a central service, before acting. It costs time."},{term:"key generation service",meaning:"A separate service (KGS) that creates random unique codes ahead of time and hands them out in batches."},{term:"batch",meaning:"A group of items handled together in one go, like 1,000 codes at once."},{term:"replicated",meaning:"Copied onto several machines, so the loss of one doesn't stop the service."},{term:"hot path",meaning:"The busiest and most important route through a system; for a shortener, the redirect."},{term:"cache",meaning:"A small, very fast store of popular data kept in memory, so most requests skip the slower database."},{term:"memory",meaning:"The computer's fast working space. Much faster than storage, but smaller and emptied when the power goes off."},{term:"Redis",meaning:"A popular, very fast in-memory store, often used as a cache."},{term:"80/20 rule",meaning:"A rule of thumb that roughly 20 percent of items get 80 percent of the requests."},{term:"cache hit",meaning:"When the data you want is already in the cache, so you get it fast."},{term:"cache miss",meaning:"When the data isn't in the cache, so you must fetch it from the slower database."},{term:"replica",meaning:"A copy of the database on another machine, used to share reading."},{term:"primary",meaning:"The main copy of the database that accepts writes and copies changes to the replicas."},{term:"availability",meaning:"Always answering, even if the answer might be slightly out of date."},{term:"consistency",meaning:"Always giving the very latest data."},{term:"sharding",meaning:"Splitting data across several machines so each holds only a slice."},{term:"shard",meaning:"One slice of the data when it's split across machines."},{term:"mod",meaning:"Short for modulo: the remainder after dividing. 7 mod 4 is 3."},{term:"region",meaning:"A group of data centres (buildings full of servers) in one part of the world."},{term:"global load balancer",meaning:"A load balancer that sends each user to the nearest region."},{term:"queue",meaning:"A waiting line of tasks that background workers pick up and handle later."},{term:"worker",meaning:"A background program that takes tasks off a queue and handles them."},{term:"asynchronous",meaning:"Done later, separately, rather than while the user waits."},{term:"301",meaning:'The "moved permanently" redirect. Browsers remember it and skip your server on later clicks.'},{term:"302",meaning:'The "found, temporarily elsewhere" redirect. Browsers ask your server every time.'},{term:"warm the cache",meaning:"Fill an empty cache with popular data ahead of demand, so the database isn't flooded."},{term:"background job",meaning:"A program that runs on a schedule, away from users, to do chores like deleting expired links."},{term:"lazy deletion",meaning:"Not deleting an expired item right away, but treating it as gone when someone next asks for it."},{term:"rate-limit",meaning:"Cap how many requests someone can make in a period of time, like 10 links per minute."},{term:"blocklist",meaning:"A list of known bad sites or users that the system refuses."}]};export{e as default};
