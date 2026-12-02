const e={id:"comp-networking-http-db-indexes",unitId:"computing-basics",order:3,title:"Networking basics: HTTP, DNS, TLS, and how databases use indexes",summary:'Two "explain this to me" questions reveal whether you understand the systems you build on: what happens between pressing enter on a URL and seeing the page, and what happens inside the database when your query runs. The first is a chain of layers (DNS finds the address, TCP opens a reliable connection, TLS encrypts it, HTTP carries the request and response); the second comes down to whether an index lets the database jump to the right row instead of reading every row. This lesson walks both step by step, with real HTTP text and real SQLite query plans and timings.',keyPoints:["DNS turns a hostname into an IP address and caches the answer for the record's TTL; TCP's three-way handshake gives an ordered, reliable byte stream; TLS checks the server's certificate and encrypts everything after; HTTP sends a request and gets back a status line, headers and a body.","HTTP is stateless: every request stands alone, so identity travels on each request in a cookie or token.","Idempotent means doing a request twice has the same effect as doing it once; GET, PUT and DELETE should be idempotent, POST need not be, so clients and proxies can only safely retry the idempotent ones after a timeout.",'Status codes classify the answer: 2xx success, 3xx redirect, 4xx client error, 5xx server error; 429 and 503 say "try again later".',"Without an index a lookup is a full table scan that reads every row (O(n)); a B-tree index finds a row in a handful of page reads (O(log n)), about 4 levels even for a billion rows.","Indexes cost space and slow every insert, update and delete, because each index must be updated too.","A composite index on (a, b) is used left to right: it helps queries filtering on a, or a and b, but not b alone.","Run EXPLAIN (EXPLAIN QUERY PLAN in SQLite) to see whether the database scans the table or searches an index."],body:"",resources:[{title:"MDN: An overview of HTTP",url:"https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",type:"article",free:!0},{title:"MDN: HTTP response status codes",url:"https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",type:"article",free:!0},{title:"MDN glossary: TLS",url:"https://developer.mozilla.org/en-US/docs/Glossary/TLS",type:"article",free:!0},{title:"Use The Index, Luke: SQL indexing explained",url:"https://use-the-index-luke.com/",type:"article",free:!0}],video:{youtubeId:"AlkDbnbv7dk",title:"What happens when you type a URL into your browser?",channel:"ByteByteGo"},check:[{q:"Walk through what happens between pressing enter on https://example.com/feed and the first byte of HTML, naming what each protocol layer contributes.",rubric:["DNS turns the hostname into an IP, with caching by TTL","TCP three-way handshake gives an ordered reliable byte stream","TLS handshake verifies the certificate and encrypts everything after","HTTP request with headers and cookie, stateless, gets a status line and body back"]},{q:"Explain why GET and PUT should be idempotent but POST need not be, and how that connects to safe client retries.",rubric:["Idempotent means repeating the request has the same effect as doing it once","GET reads and PUT replaces, so repeats are harmless; POST creates or triggers, so repeats may duplicate","Clients and proxies can retry idempotent requests safely after a timeout","Status codes such as 429 or 503 signal when a retry is appropriate"]},{q:"A lookup by code on a billion-row table is slow. Explain what the B-tree index changes, what it costs, and how you would confirm it is being used.",rubric:["Without an index the database scans every page; with a B-tree it does O(log n) lookups","Indexes slow writes and take space because each insert updates the tree","Composite indexes are used left to right, so column order matters","Run EXPLAIN to see whether the planner chose an index scan"]}],bites:[{emoji:"✉️",title:"A letter, a courier and a sealed envelope",body:`Imagine posting a letter to a friend whose address you don't know. ✉️

1. First you **look them up** in a directory to get their street address.
2. Then you hire a **reliable courier** who numbers the pages, confirms each one arrived, and resends any that went missing.
3. The contents are private, so you **seal them** in an envelope only your friend can open, after checking their ID.
4. Finally, the letter is written in a **format you both understand**: *"Please send me your holiday photos"*, and a reply starting *"Here you go"* or *"Sorry, I don't have them"*.

Opening a web page in your **browser** (the app you use for websites, like Chrome or Safari) is exactly these four steps, done by four sets of rules in a fraction of a second. 🚀

At the other end, the website often has to find **one record among millions**. Without help, it looks the way you'd search a phone book whose pages are in random order: read every entry. 📖 With an **index**, it does what you do with a real phone book: open near the right letter and narrow down in a few steps. That's the difference between milliseconds and minutes.

**By the end you'll be able to:**
- walk through what happens when you open \`https://example.com/feed\`, naming what each layer adds,
- explain web request types, status codes, "stateless" and "idempotent", and why idempotency makes retrying safe,
- explain what a database index changes, what it costs, how multi-column indexes work, and how to check one is being used.

Every word gets explained the first time it appears. Let's send that letter! 📮`,words:["browser"],quiz:{q:`In the letter story, what's the job of the "reliable courier"?`,options:["Finding your friend's address","Writing the letter","Making sure every page arrives, in order, resending lost ones"],answer:2,why:"The directory finds the address; the courier guarantees delivery and order; the envelope keeps it private; the shared format makes it understandable. Four jobs, four layers."}},{emoji:"🌐",title:"Networks, packets, addresses and ports",explain:{what:"A network lets computers send data as small packets to numeric IP addresses and ports; protocols are the agreed rules for each part of the conversation.",how:"Messages are split into packets addressed to a machine (IP address) and a program on it (port). Different protocols each solve one problem: finding addresses, reliable delivery, privacy, and the meaning of messages.",why:"Knowing which layer does what lets you explain a page opening step by step, which is one of the most common interview questions."},body:`A **network** is a set of computers connected so they can send each other data. The **internet** is a network of networks, spanning the planet. 🌍

Data doesn't travel as one big lump. It's chopped into small chunks called **packets**. A large message becomes many packets, and on the journey they can arrive **out of order**, **twice**, or **not at all**. 📦📦❓

To get packets to the right place you need addresses:
- An **IP address** is the numeric address of a machine on the network, such as \`93.184.215.14\`. Like a street address. 🏠
- A **port** is a number that picks *which program* on that machine gets the data. Like a flat number in a building. Web programs listen on port **443** for secure web traffic and **80** for plain web traffic.

Two roles you'll hear constantly:
- A **server** is a computer (or program) that waits for requests and answers them, like the computer running a website.
- A **client** is the one that asks, like your browser.

And one word that ties the lesson together: a **protocol** is an agreed set of rules for how two programs talk, like the rules of writing a formal letter. Opening a web page uses several **layered protocols**, each solving one problem:

| Problem | Protocol | Letter version |
|---|---|---|
| What's the address? | DNS | the directory |
| Deliver reliably, in order | TCP | the courier |
| Keep it private and genuine | TLS | the sealed envelope + ID check |
| What are we saying? | HTTP | the shared letter format |

We'll meet them one at a time. 👋`,words:["network","internet","packet","IP address","port","server","client","protocol"],quiz:{q:"What does a port number pick out?",options:["Which program on the machine receives the data","Which country the computer is in","How fast the network is"],answer:0,why:"The IP address picks the machine; the port picks the program on it, like a flat number within a building. Secure web traffic usually goes to port 443."}},{emoji:"📒",title:"DNS: the internet's directory",explain:{what:"DNS turns a hostname like example.com into an IP address, caching answers for their TTL.",how:"Your browser and operating system check their caches, then ask a resolver. If needed, the resolver asks the root servers, then the .com servers, then example.com's own server. Each answer is cached for its time-to-live.",why:"Computers need numeric addresses to send packets, and caching means the slow full lookup happens rarely, so most pages start fast."},body:`Computers route packets by IP address, not by name. But you type \`example.com\`, a **hostname** (also called a **domain**): a human-friendly name. Who translates?

**DNS** (Domain Name System) is the internet's directory: it turns hostnames into IP addresses. 📒

How a lookup works:

\`\`\`text
browser cache -> operating system cache -> resolver
resolver (if not cached): root servers -> ".com" servers -> example.com's own DNS server
answer: 93.184.215.14, valid for TTL = 3600 seconds (cached at each step)
\`\`\`

Step by step:
1. The browser checks its own memory of recent answers. Then the **operating system** (the master program running your computer, like macOS) checks its memory.
2. If neither knows, it asks a **resolver**: a DNS server that looks names up on your behalf, run by your internet provider or a public service.
3. If the resolver hasn't seen the name recently, it walks the hierarchy: the **root servers** say who handles \`.com\`; those say who handles \`example.com\`; and *that* server gives the address.

Every answer carries a **TTL** (time to live): how long it may be reused. Each step keeps a **cache** (a stored copy of an answer, kept so it needn't be fetched again) for that long. With TTL = 3600 seconds, the answer is reused for an hour. So most lookups are answered from a cache in about a millisecond. ⚡

Two extras:
- Large sites return **different addresses depending on where you are**, which is how they send you to a nearby data centre.
- DNS usually runs over **UDP**, a simpler protocol that sends packets with no ordering or resending. A lookup is one tiny question and one tiny answer, so speed beats ceremony.`,words:["hostname","domain","DNS","operating system","resolver","TTL","cache","caching","UDP"],quiz:{q:"A DNS answer has TTL = 3600. A minute later you visit the site again. What usually happens?",options:["The full lookup through root servers runs again","The cached answer is reused, because 60 seconds is within the 3600-second TTL","The site refuses to open"],answer:1,why:"TTL says how long the answer may be reused. 60 seconds is well within an hour, so a cache answers instantly without asking anyone."}},{emoji:"🤝",title:"TCP: the reliable courier",explain:{what:"TCP turns unreliable, unordered packets into a reliable, ordered byte stream between two programs.",how:"A three-way handshake (SYN, SYN-ACK, ACK) agrees on starting numbers. Then every byte is numbered, acknowledged by the receiver, resent if lost, and reassembled in order.",why:"Web pages must arrive complete and in order. TCP gives the layers above a dependable connection so they never deal with lost or shuffled packets."},body:`The network only promises to *try* to deliver each packet. Packets can be lost, duplicated or reordered. Imagine receiving a letter as a pile of loose, unnumbered pages, some missing. 😵

**TCP** (Transmission Control Protocol) fixes that. It turns unreliable packets into a **reliable, ordered stream of bytes** (a **byte** is a small unit of data, about one letter) between two programs:
- it **numbers** every byte it sends,
- the receiver **acknowledges** what arrived,
- anything missing is **resent**,
- and the receiver **reassembles** everything in order.

Before any real data flows, the two sides do a **handshake**: a short exchange of messages to set up the connection. TCP's is the famous **three-way handshake**:

\`\`\`text
browser -> server:  SYN       ("I want to talk; my numbering starts at x")
server  -> browser: SYN-ACK   ("OK; mine starts at y; I got x")
browser -> server:  ACK       ("got y")
now there is a reliable, ordered byte stream in both directions
\`\`\`

SYN stands for *synchronise* (agree on starting numbers) and ACK for *acknowledge*. Three messages, and both sides know each other's numbering, so every later byte can be tracked.

| Without TCP | With TCP |
|---|---|
| a pile of postcards: some lost, some twice, any order | a phone call: everything arrives, in order |

Why not use TCP for DNS too? Because the handshake costs a round trip before anything useful happens. For a tiny DNS question, UDP's "just send it" is quicker; if the answer gets lost, simply ask again. For a web page, you need every byte in the right order, so TCP it is. 📞`,words:["TCP","byte","handshake","three-way handshake"],quiz:{q:"What are the three messages of TCP's handshake, in order?",options:["ACK, SYN, SYN-ACK","SYN, ACK, FIN","SYN, SYN-ACK, ACK"],answer:2,why:"The browser says SYN (here's my starting number), the server replies SYN-ACK (here's mine, got yours), the browser confirms with ACK. Then data flows."}},{emoji:"🔐",title:"TLS: the sealed envelope with an ID check",explain:{what:"TLS encrypts the connection and proves the server's identity with a certificate signed by a trusted certificate authority.",how:"After TCP connects, the server sends its certificate; the browser checks the hostname, the signature and the expiry date; both sides agree on encryption keys; everything after that is encrypted and tamper-evident.",why:"Without it, anyone on the path could read or alter passwords, cookies and pages. It gives confidentiality, integrity and authentication, though it doesn't hide which host you visited."},body:`Packets pass through many machines you don't control: your café's Wi-Fi, internet providers, and more. Without protection, any of them could read or change your data. 👀

**TLS** (Transport Layer Security) adds protection on top of TCP. It's the "s" in \`https\`, so **HTTPS** means "the web's language, wrapped in TLS".

Two key words:
- **Encryption** is scrambling data so only someone with the right key can read it. 🔑
- A **certificate** is a digital ID card for a website, signed by a **certificate authority** (CA): an organisation your browser already trusts.

The TLS handshake, which runs right after TCP's:

\`\`\`text
server sends its certificate for example.com, signed by a CA
browser checks: right hostname? signed by a CA it trusts? not expired?
both sides agree on fresh encryption keys
from here on, everything is encrypted and tamper-evident
\`\`\`

What TLS gives you:

| Guarantee | Meaning | Envelope version |
|---|---|---|
| **Confidentiality** | nobody in between can read it | sealed envelope |
| **Integrity** | any tampering is detected | an unbroken seal |
| **Server authentication** | it really is example.com | checking your friend's ID |

Everything after the handshake is encrypted: the page path (\`/feed\`), the cookies, the page itself.

What TLS does **not** do:
- It doesn't hide **which host** you connected to (the IP address, and usually the hostname, are visible).
- It doesn't make the website's own code secure. A buggy site served over HTTPS is still buggy. 🐛`,words:["TLS","HTTPS","encryption","certificate","certificate authority"],quiz:{q:"You visit `https://shop.example` over café Wi-Fi. What can the café still see?",options:["Your password and the pages you view","Which host you connected to, but not the encrypted contents","Nothing at all"],answer:1,why:`TLS encrypts the contents (paths, cookies, pages), but the machine you're connecting to is still visible. That's why "HTTPS hides everything" is a myth.`}},{emoji:"🗺️",title:"Worked example: the whole journey of one click",explain:{what:"The full sequence from pressing enter to receiving the page: read the URL, DNS, TCP, TLS, HTTP request, server work, HTTP response, then extra files.",how:"DNS finds the IP address; TCP opens a reliable connection to port 443; TLS verifies the certificate and encrypts; HTTP sends GET /feed with headers and a cookie; the server replies with a status line, headers and the HTML.",why:"Walking this chain in order, naming what each layer adds, is a classic interview question that shows you understand the systems you build on."},body:`You type \`https://example.com/feed\` and press enter. A **URL** (web address) has parts: the **scheme** (\`https\`, saying which rules to use), the host (\`example.com\`) and the **path** (\`/feed\`, which page on that host). Here's the full path, in order:

\`\`\`text
 1. Browser reads the URL:  scheme=https  host=example.com  path=/feed  (port 443 implied by https)
 2. DNS: example.com -> 93.184.215.14 (from a cache if within the TTL)
 3. TCP three-way handshake with 93.184.215.14 port 443: SYN, SYN-ACK, ACK
 4. TLS handshake: check the certificate, agree on keys; everything after is encrypted
 5. HTTP request (inside the encrypted stream)
      GET /feed HTTP/1.1
      Host: example.com
      Cookie: session=abc123
 6. Server work: find the code for /feed, check the session cookie, ask the database, build the page
 7. HTTP response
      HTTP/1.1 200 OK
      Content-Type: text/html
      Cache-Control: max-age=60
      (blank line, then the HTML body)
 8. Browser draws the page, then repeats steps 5-7 for images, styling and scripts,
    reusing the same connection (or fetching them from a nearby CDN)
\`\`\`

**HTML** is the text format web pages are written in. Steps 5 to 7 are **HTTP**, the next topic.

In step 8, a **CDN** (content delivery network) is a worldwide set of caching servers that hand out copies of content from somewhere near you. A related word: a **proxy** is a machine that forwards requests on a client's behalf.

**Where does caching happen?** Everywhere! The browser (pages and DNS answers), the operating system (DNS), the resolver (DNS), CDNs (pages and images) and the server itself. That's why the second visit to a site is so much faster. 🏎️

**The order to memorise:** DNS → TCP → TLS → HTTP. Each needs the one before it: you can't connect without an address, can't encrypt without a connection, and can't send a private request without encryption.`,words:["URL","scheme","path","HTML","HTTP","CDN","proxy"],quiz:{q:"Which order is correct?",options:["TCP, DNS, HTTP, TLS","DNS, TLS, TCP, HTTP","DNS, TCP, TLS, HTTP"],answer:2,why:"You need the address (DNS) before connecting (TCP), a connection before encrypting it (TLS), and encryption before sending the private request (HTTP)."}},{emoji:"📨",title:"HTTP: requests and responses",explain:{what:"HTTP messages are text: a request (method, path, headers, optional body) and a response (status line, headers, body).",how:"The client writes a request line like GET /feed HTTP/1.1, then Name: value headers, then a blank line. The server answers with a status line like HTTP/1.1 200 OK, its own headers, a blank line, and the body.",why:"Knowing the exact shape of a request and response lets you read real traffic, fix websites, and design web services confidently."},body:`**HTTP** (Hypertext Transfer Protocol) is the request-and-response language of the web. The client sends a **request** (what it wants); the server sends back a **response** (the answer). It's plain, readable text. (Newer versions, HTTP/2 and HTTP/3, encode the same ideas more compactly.)

**A request:**

\`\`\`text
GET /feed HTTP/1.1
Host: example.com
Cookie: session=abc123
\`\`\`

| Part | Example | Meaning |
|---|---|---|
| Request line | \`GET /feed HTTP/1.1\` | the verb (**HTTP method**), the path, the HTTP version |
| **Headers** | \`Host: example.com\` | \`Name: value\` lines of extra information |
| (blank line) | | "headers finished" |
| **Body** | (none for a GET) | the main content, if any |

**A response:**

\`\`\`text
HTTP/1.1 200 OK
Content-Type: text/html
Cache-Control: max-age=60

<h1>feed</h1>
\`\`\`

| Part | Example | Meaning |
|---|---|---|
| **Status line** | \`HTTP/1.1 200 OK\` | version, **status code**, reason |
| Headers | \`Content-Type: text/html\` | "the body is an HTML page" |
| Headers | \`Cache-Control: max-age=60\` | "you may reuse this for 60 seconds" |
| (blank line) | | "headers finished" |
| Body | \`<h1>feed</h1>\` | the page itself |

A **status code** is a three-digit number saying how it went: 200 means OK, 404 means Not Found. We'll tour the others soon.

That's it: a request line, headers, blank line, optional body; and back comes a status line, headers, blank line, body. Every web page you've ever seen arrived this way. ✨`,words:["request","response","method","header","body","status line","status code"],quiz:{q:"In `HTTP/1.1 404 Not Found`, what is 404?",options:["The status code","The port number","The length of the body"],answer:0,why:'The status line holds the version, the status code and a short reason. 404 is the code for "Not Found".'}},{emoji:"🧪",title:"Seeing HTTP for real",explain:{what:"A small script that runs a local web server and sends it a hand-written HTTP request over a TCP connection.",how:"The Hello class answers GET requests with a status line, headers and a body. The script opens a TCP socket to it, sends request text ending in a blank line, reads the reply until the connection closes, and prints it.",why:"Seeing the raw text proves HTTP is just structured messages over a TCP connection, which makes every later idea (headers, cookies, status codes) concrete."},body:`This script starts a tiny web server **on your own computer** and sends it a request by hand. Don't worry about every detail; follow the blocks.

\`\`\`python
import socket
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer

class Hello(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self):
        body = b"<h1>feed</h1>"
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Set-Cookie", "session=abc123")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):        # keep the demo output quiet
        pass

server = HTTPServer(("127.0.0.1", 0), Hello)      # port 0: pick any free port
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()

request = (
    "GET /feed HTTP/1.1\\r\\n"
    "Host: 127.0.0.1\\r\\n"
    "Accept: text/html\\r\\n"
    "Connection: close\\r\\n"
    "\\r\\n"
)
with socket.create_connection(("127.0.0.1", port)) as conn:   # TCP connection
    conn.sendall(request.encode())
    response = b""
    while chunk := conn.recv(4096):
        response += chunk
print(response.decode())
server.shutdown()
\`\`\`

- \`class Hello\` is a **class**: a blueprint describing how our server answers. Its **function** \`do_GET\` runs for every GET request: it sends status 200, three headers, the blank line (\`end_headers\`) and the body.
- \`HTTPServer(("127.0.0.1", 0), Hello)\` starts a server. \`127.0.0.1\` always means "this computer". A **thread** (a separate line of work running alongside the rest) keeps it answering in the background.
- \`request\` is a real HTTP request, written out by hand. \`\\r\\n\` is the line ending HTTP requires; the final empty line means "headers finished".
- \`socket.create_connection\` opens a TCP connection (doing the three-way handshake for us). A **socket** is a program's end of a network connection. \`sendall\` sends the request; the **while loop** reads the reply in chunks until the server hangs up.
- No TLS here: it's local, plain HTTP.

Real output:

\`\`\`text
HTTP/1.1 200 OK
Server: BaseHTTP/0.6 Python/3.9.6
Date: Wed, 02 Dec 2026 11:03:56 GMT
Content-Type: text/html
Content-Length: 13
Set-Cookie: session=abc123

<h1>feed</h1>
\`\`\`

Status line, headers, blank line, body: exactly the shape from the last section. 🎉 Python added \`Server\` and \`Date\` headers itself.`,words:["class","function","thread","socket","while loop"],quiz:{q:'In the request text, what does the final empty line (`"\\r\\n"` on its own) mean?',options:["End of the headers","Close the connection now","Retry the request"],answer:0,why:"HTTP marks the end of the headers with a blank line. Anything after it would be the body. Responses use the same rule."}},{emoji:"🍪",title:"Stateless: why cookies exist",explain:{what:"HTTP is stateless: the server remembers nothing between requests, so identity travels on every request in a cookie or token.",how:"After you log in, the server replies with Set-Cookie: session=...; the browser stores it and sends Cookie: session=... on every later request, and the server looks up who that session belongs to.",why:"Because each request carries its own identity, any server in a big group can answer it, which makes sites easy to scale."},body:`HTTP is **stateless**: the server keeps no memory of earlier requests. Each request stands completely alone and must carry everything needed to answer it. 🧠❌

Like a shop assistant with no memory: every time you walk up, you must show your loyalty card again, even if you were there a minute ago.

So how does a site know you're logged in? The response in our demo had:

\`\`\`text
Set-Cookie: session=abc123
\`\`\`

A **cookie** is a small piece of data the server asks the browser to store and **send back on every later request**. Usually it's a **session id**: a random label the server links to "this is Ana, logged in". 🍪

| Request | Browser sends | Server knows |
|---|---|---|
| 1. Log in | username and password | creates session abc123, replies \`Set-Cookie: session=abc123\` |
| 2. Open /feed | \`Cookie: session=abc123\` | "abc123 is Ana" → Ana's feed |
| 3. Open /settings | \`Cookie: session=abc123\` | "abc123 is Ana" again |

The other common way to carry identity is a **token** (a signed pass proving who you are) in a header: \`Authorization: Bearer <token>\`. Phone apps often do this.

**Why design it this way?** Statelessness is what lets **any one of many servers** answer any request. Big sites run hundreds of identical servers; since each request carries its own identity, it doesn't matter which one picks it up. That makes growing a site easy: just add servers. 📈

One more detail: HTTP/1.1 can reuse one connection for several requests in turn; HTTP/2 can send many requests at once over a single connection.`,words:["stateless","cookie","session id","token"],quiz:{q:"Why must the cookie be sent on every request?",options:["Because HTTP is stateless: the server doesn't remember earlier requests","Because cookies expire after one request","Because the browser can't store data"],answer:0,why:"Each request stands alone. Sending the session cookie every time is how the server recognises you, and it lets any server answer."}},{emoji:"🔤",title:"HTTP methods: the verbs of the web",explain:{what:"HTTP methods are the verbs: GET reads, POST creates or triggers, PUT replaces, PATCH changes part, DELETE removes.",how:"Each request names a resource by its path and a method saying what to do to it. GET is safe (changes nothing); POST makes something new; PUT sets a named resource to an exact state.",why:"Using the right verb lets browsers, robots and proxies know which requests they may repeat or reuse, and makes web services predictable."},body:'The first word of a request, the HTTP method, says **what you want to do**. A thing the server manages, like one order or one user, is called a **resource**, and it\'s named by a path like `/orders/42`.\n\n| Method | Meaning | Example |\n|---|---|---|\n| `GET` | read it; must not change anything | `GET /orders/42`: show order 42 |\n| `POST` | create something new, or trigger an action | `POST /orders`: place a new order |\n| `PUT` | replace it with exactly what I send | `PUT /orders/42`: set order 42 to this |\n| `PATCH` | change part of it | `PATCH /orders/42`: just change the address |\n| `DELETE` | remove it | `DELETE /orders/42` |\n\nA GET must never change data. Requests that only read and change nothing are called **safe**. Why so strict? Because all sorts of machines send GETs on their own: search-engine robots crawling pages, browsers fetching links in advance to seem faster, proxies retrying. If `GET /delete-account` actually deleted accounts, a robot could wipe them all. 😱\n\n**REST** is the popular convention of giving each resource its own URL (`/orders/42`) and using the methods as the verbs on it, rather than inventing URLs like `/doDeleteOrder?id=42`.\n\nNote the difference between POST and PUT:\n- `POST /orders` says *"make a **new** order"*: the server picks the new id.\n- `PUT /orders/42` says *"order 42 should be **exactly** this"*: you name which one.\n\nThat difference is about to matter a lot. 👀',words:["resource","safe","REST"],quiz:{q:'Which method should a "place a new order" button use?',options:["GET","POST","DELETE"],answer:1,why:"Creating something new is POST's job. GET must never change data, because machines send GETs automatically."}},{emoji:"🚦",title:"Status codes: how did it go?",explain:{what:"Status codes are three-digit results grouped by first digit: 2xx success, 3xx redirect, 4xx client error, 5xx server error.",how:"The server picks the code that describes the outcome. Clients read the class to decide what to do: show the page, follow a redirect, fix the request, or wait and retry when told 429 or 503.",why:"Codes let browsers, apps and proxies react correctly without reading the body, including knowing when a retry makes sense."},body:`Every response starts with a three-digit status code. The **first digit** tells you the class:

| Class | Meaning | Common codes |
|---|---|---|
| **2xx** | ✅ success | 200 OK, 201 Created, 204 No Content |
| **3xx** | ↪️ go elsewhere (a **redirect**) | 301 moved permanently, 302 moved temporarily, 304 Not Modified |
| **4xx** | 🙅 the **client** did something wrong | 400 Bad Request, 401 not logged in, 403 Forbidden, 404 Not Found, 429 Too Many Requests |
| **5xx** | 💥 the **server** failed | 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable |

A few deserve a closer look:
- **304 Not Modified**: "the copy you already have is still good; use your cached copy." Saves sending the page again. Headers like \`Cache-Control\` (how long to reuse) and \`ETag\` (a fingerprint of the content) make this work for browsers and CDNs.
- **401 versus 403**: 401 means "I don't know who you are, log in"; 403 means "I know who you are, and you're not allowed".
- **429 Too Many Requests** and **503 Service Unavailable** both mean **"try again later"**, often with a \`Retry-After\` header saying how long to wait. ⏳

That last pair matters for the next topic. Compare:

| Response | Will sending the same request again help? |
|---|---|
| 429 or 503 | ✅ probably, after waiting |
| 400 Bad Request | ❌ no: it'll fail the same way every time |
| 500 | maybe; it depends what broke |

So status codes don't just report what happened. They tell the client **what to do next**.`,words:["redirect"],quiz:{q:"An app gets `503 Service Unavailable` with `Retry-After: 30`. Best reaction?",options:["Wait about 30 seconds, then try again","Give up forever","Resend immediately in a tight loop"],answer:0,why:"503 means the server is temporarily unable to cope, and Retry-After says how long to wait. Hammering it immediately only makes things worse."}},{emoji:"🔁",title:"Idempotent: doing it twice equals doing it once",explain:{what:"An idempotent request has the same effect whether it's done once or many times.",how:"GET only reads; PUT sets a named resource to an exact state; DELETE removes it. Repeating any of them leaves the same end result. POST creates something new each time, so repeating it can create duplicates.",why:"Networks fail mid-request, so clients sometimes have to resend. Idempotent requests can be resent without fear; non-idempotent ones need extra care."},body:`**Idempotent** (said "eye-dem-POH-tent") means doing an operation twice has the **same effect** as doing it once. Pressing a lift's call button twice still calls one lift. 🛗

| Method | Idempotent? | Why |
|---|---|---|
| GET | ✅ | it only reads, so repeating changes nothing |
| PUT | ✅ | "set order 42 to exactly this": setting it twice leaves the same result |
| DELETE | ✅ | deleting the same thing twice: it's still just deleted |
| POST | ❌ (need not be) | "create a new order": repeating may create a **duplicate** |

Let's see it in code, with a **dictionary** (a collection of key → value pairs, written in curly brackets) standing in for the server's data:

\`\`\`python
orders = {}          # the server's data: order id -> order details
next_id = 1

def post_order(item):            # POST /orders: create a NEW order each time
    global next_id
    orders[next_id] = item
    next_id += 1

def put_order(order_id, item):   # PUT /orders/<id>: set this order to exactly this
    orders[order_id] = item

post_order("1 pizza")
post_order("1 pizza")            # the client retried after a timeout
print("after POST twice:", orders)

orders.clear()
put_order(42, "1 pizza")
put_order(42, "1 pizza")         # the same retry
print("after PUT twice: ", orders)
\`\`\`

- \`post_order\` stores the item under a **new** id each time, then adds 1 to \`next_id\`. (\`global\` lets the function change \`next_id\`, which lives outside it.)
- \`put_order\` stores the item under the id **you** give, overwriting whatever was there.

Real output:

\`\`\`text
after POST twice: {1: '1 pizza', 2: '1 pizza'}
after PUT twice:  {42: '1 pizza'}
\`\`\`

POST twice: **two pizzas**. 🍕🍕 PUT twice: still **one** order 42. That's idempotency in one picture.`,words:["idempotent","dictionary","global"],quiz:{q:'`PUT /profile/7` with `{"name": "Ana"}` is sent three times. What\'s the result?',options:["Three profiles named Ana","An error","Profile 7 has the name Ana, same as after one request"],answer:2,why:"PUT sets the named resource to exactly what you send. Doing it three times leaves the same state as once. That's idempotent."}},{emoji:"⏱️",title:"Why idempotency makes retries safe",explain:{what:"After a timeout the client can't tell if the request happened; idempotent requests can simply be retried, POSTs need an idempotency key.",how:"Clients and proxies automatically resend GET, PUT and DELETE because repeating them is harmless. For POST, the client attaches a unique key; the server stores results by key and returns the stored result for a repeat instead of acting twice.",why:"Without this, a lost response turns into duplicate orders or double charges. With it, unreliable networks become safe to work with."},body:`Networks fail **in the middle**. Here's the nightmare:

| Step | What happens |
|---|---|
| 1 | The app sends \`POST /payments\` |
| 2 | The server **charges the card** ✅ |
| 3 | The response is lost on the way back 📡❌ |
| 4 | The app waits... and gives up: a **timeout** (no answer in time) |
| 5 | The app doesn't know: did the payment happen or not? |

What should it do? Send it again, a **retry**? It depends entirely on idempotency:
- For an **idempotent** request (GET, PUT, DELETE), the uncertainty doesn't matter. Doing it again leaves the same result, so **retrying is safe**. That's why browsers, client code and proxies retry these automatically after a timeout. 👍
- For **POST**, a blind retry might **charge the customer twice** (or order two pizzas). So they don't retry POST automatically. 🚫

**How do you make a POST safe to retry?** Use an **idempotency key**: a unique id the client generates for this one attempt and sends with **every** retry, often as an \`Idempotency-Key\` header. The server remembers each key with its result:

| Request | Key | Server does |
|---|---|---|
| first POST | \`k-7f3a\` | new key: charges the card, stores "k-7f3a → receipt 991" |
| retry POST | \`k-7f3a\` | seen it! returns receipt 991 again, **no second charge** |

Now the operation behaves idempotently, and retries are safe. 🎉

Status codes help decide **when** to retry: \`429\` and \`503\` mean "try again later" (respect any \`Retry-After\`), while \`400\` will fail the same way however many times you send it. An **API** (the set of requests a service accepts from other programs, like a payment company's) that handles money should always support idempotency keys.`,words:["timeout","retry","idempotency key","API"],quiz:{q:"A payment POST times out. The app retries with the same idempotency key. What should the server do if the first attempt actually succeeded?",options:["Charge the card again","Return the stored result for that key without charging again","Return 404"],answer:1,why:'The key tells the server "this is the same attempt". It returns the original result, so the customer is charged exactly once.'}},{emoji:"🐌",title:"Inside the database: why a lookup can be slow",explain:{what:"Without an index, finding a row means a full table scan: reading every page and checking every row.",how:"The database stores rows in fixed-size pages on disk. For a query like WHERE code = 'c0765432', it has no clue where the row is, so it reads page after page, comparing every row's code.",why:"The work grows with the table (O(n)), so a lookup that's instant on 1,000 rows takes minutes on a billion, which is why indexes exist."},body:`Now the other end. A **database** is a program that stores lots of information in an organised way. It keeps data in **tables**; each **row** is one record (one short link) and each **column** is one field (\`code\`, \`long_url\`). 📊

| id | code | long_url |
|---|---|---|
| 1 | c0000000 | https://example.com/article/0 |
| 2 | c0000001 | https://example.com/article/1 |
| ... | ... | ... |

You ask it questions in **SQL**, the language for talking to databases. One question is a **query**:

\`\`\`sql
SELECT long_url FROM urls WHERE code = 'c0765432'
\`\`\`

In plain words: *"from the table \`urls\`, give me the \`long_url\` of the row whose \`code\` is c0765432"*.

Behind the scenes, the database reads and writes the **disk** (long-term storage) in fixed-size blocks called **pages**, often 4 or 8 KB each (a **KB** is about a thousand bytes), each holding many rows. Reading a page is the expensive unit of work. 📄

With no help, the database has no idea where that row is. So it does a **full table scan**: read every page, check every row. 🐌

How does the work grow? Programmers describe growth with **Big-O** notation. Work that grows in step with the number of rows, n, is **O(n)**:

| Rows (n) | Rows checked by a full scan |
|---|---|
| 1,000 | 1,000 |
| 1 million | 1,000,000 |
| 1 billion | 1,000,000,000 😱 |

On a billion-row table stored on disk, that's minutes for one lookup. A website can't wait minutes. We need a shortcut.`,words:["database","table","row","column","SQL","query","disk","page","KB","full table scan","Big-O","O(n)"],quiz:{q:"A full table scan on 1 million rows takes about 20 ms. Roughly how long on 1 billion rows (all else equal)?",options:["About 20 ms","About 40 ms","About 20 seconds"],answer:2,why:"O(n): 1,000 times the rows means about 1,000 times the work. 20 ms × 1,000 = 20,000 ms = 20 seconds, and far worse when the data is on disk."}},{emoji:"🌳",title:"Indexes and B-trees: the phone-book trick",explain:{what:"An index is a sorted copy of a column's values pointing to their rows, usually stored as a B-tree.",how:"A B-tree is a shallow, wide tree of pages with sorted keys. A lookup starts at the root, compares the key, follows one branch per level, and reaches a leaf that points to the row.",why:"With hundreds of keys per page, four levels cover a billion rows, so a lookup reads a handful of pages (O(log n)) instead of the whole table (O(n))."},body:`An **index** is a separate, **sorted** structure built from one or more columns, where each entry points to its row. Like the index at the back of a book: look up "photosynthesis", get "page 212", jump straight there. 📚

Almost every database index is a **B-tree**: a tree-shaped structure (like an upside-down family tree) made of **nodes**, where each node is one page holding sorted keys. It's **balanced** (every path from top to bottom is the same length) and very **wide** (hundreds of keys per node).

A tiny B-tree with two keys per node (real ones hold hundreds):

\`\`\`text
                          [ c0333333 | c0666666 ]                      root page
                 /                   |                  \\
   [ c0111111 | c0222222 ]   [ c0444444 | c0555555 ]   [ c0777777 | c0888888 ]   inner pages
     /      |       \\          /      |       \\           /      |       \\
  leaf pages: every code in sorted order, each pointing at its row id; leaves are linked left to right
\`\`\`

To find a key: start at the top node (the **root**), compare, follow one branch, repeat until a bottom node (a **leaf**), which points to the row.

Why is it so fast? Because each node holds hundreds of keys, the tree is **very shallow**. With about 200 keys per page, each level multiplies the reach by 200:

| Rows | Full scan: rows checked | B-tree levels (pages read) |
|---|---|---|
| 1,000 | 1,000 | 2 (200 × 200 = 40,000 is enough) |
| 1 million | 1,000,000 | 3 (200 × 200 × 200 = 8 million) |
| 1 billion | 1,000,000,000 | **4** (200 to the 4th = 1.6 billion) 🤯 |

Work that grows this slowly is **O(log n)**: each step cuts the search down hugely, so multiplying the table by 1,000 adds about **one** level.

Bonus: because the leaves are sorted and linked, **ranges** (\`WHERE created_at > '2026-11-01'\`) and sorting by the indexed column (\`ORDER BY\`) are fast too: find the start, then walk along the leaves. 🚶`,words:["index","B-tree","node","branch","root","leaf","O(log n)"],quiz:{q:"With 200 keys per page, how many B-tree levels cover 8 million rows?",options:["3","8","200"],answer:0,why:"Each level multiplies the reach by 200: 200, 40,000, then 8,000,000. Three levels are enough for 8 million rows."}},{emoji:"🧭",title:"Worked example: trace a lookup step by step",explain:{what:"A step-by-step trace of finding one code in a small B-tree.",how:"At each node, compare the target with the sorted keys to choose a branch: bigger than all keys goes right, smaller than the first goes left. After a few levels you reach a leaf holding the row id, then read that row's page.",why:"Tracing it by hand shows why a lookup costs only a few page reads, and lets you explain indexes confidently in an interview."},body:"Let's find `c0765432` in the small tree from the last section:\n\n```text\n                          [ c0333333 | c0666666 ]\n                 /                   |                  \\\n   [ c0111111 | c0222222 ]   [ c0444444 | c0555555 ]   [ c0777777 | c0888888 ]\n```\n\nIn each node, the keys split the children: left of the first key, between the keys, right of the last key.\n\n| Step | Page read | Comparison | Next |\n|---|---|---|---|\n| 1 | root `[c0333333, c0666666]` | c0765432 > c0666666 | rightmost child |\n| 2 | inner `[c0777777, c0888888]` | c0765432 < c0777777 | leftmost child |\n| 3 | leaf with codes c0666667 to c0777776 | find c0765432 in sorted order | row id 765433 |\n| 4 | the table page holding row 765433 | read `long_url` | done ✅ |\n\n**Four page reads** instead of reading the whole table.\n\nWhy does step 1 go right? The codes are compared like words in a dictionary, character by character. `c0765432` and `c0666666` match up to `c0`, then 7 is bigger than 6, so c0765432 comes after c0666666: rightmost branch.\n\nWhy does step 2 go left? Compare `c0765432` with `c0777777`: they match up to `c07`, then 6 is smaller than 7, so it comes first: leftmost branch.\n\nWhy is the row id 765433? In this table, codes were given out in order starting from `c0000000` at row 1, so code number 765,432 sits in row 765,433. (Off by one, because the rows start counting at 1 and the codes at 0.)\n\nNow scale up the same moves: a billion rows, still just ~4 levels, so ~5 page reads including the table page. That's the magic. 🪄",quiz:{q:"In the same tree, which branch does the root send `c0500000` down?",options:["Leftmost","Rightmost","Middle"],answer:2,why:"c0500000 is bigger than c0333333 but smaller than c0666666, so it falls between the two root keys: the middle child."}},{emoji:"⚡",title:"Real timings and EXPLAIN in SQLite",explain:{what:"EXPLAIN shows the query planner's chosen strategy, so you can see whether a query scans the table or searches an index.",how:"We time a lookup on a million rows, ask for the plan (SCAN), add an index with CREATE INDEX, then time and ask again (SEARCH USING INDEX). The plan text tells you exactly what the database did.",why:"Guessing about performance is unreliable; the planner may ignore your index. EXPLAIN confirms the index is used, and timings show the dramatic difference."},body:`Now for real. **SQLite** is a small database that comes built into Python. Here's a million-row experiment:

\`\`\`python
import sqlite3
import time

db = sqlite3.connect(":memory:")            # a throwaway database held in memory
db.execute("CREATE TABLE urls (id INTEGER PRIMARY KEY, code TEXT, long_url TEXT)")
rows = [(f"c{i:07d}", f"https://example.com/article/{i}") for i in range(1_000_000)]
db.executemany("INSERT INTO urls (code, long_url) VALUES (?, ?)", rows)

query = "SELECT long_url FROM urls WHERE code = ?"

def timed_lookup(label):
    start = time.perf_counter()
    for _ in range(20):
        db.execute(query, ("c0765432",)).fetchone()
    ms = (time.perf_counter() - start) / 20 * 1000
    plan = db.execute("EXPLAIN QUERY PLAN " + query, ("c0765432",)).fetchall()
    print(f"{label}: {ms:8.3f} ms per lookup   plan: {plan[0][-1]}")

timed_lookup("no index  ")
db.execute("CREATE INDEX idx_urls_code ON urls (code)")
timed_lookup("with index")
\`\`\`

Block by block:
- \`sqlite3.connect(":memory:")\` creates a database held in memory, just for this run.
- \`CREATE TABLE\` makes the \`urls\` table. Then we insert a million rows with codes \`c0000000\` to \`c0999999\`. The \`?\` marks are slots filled in from each pair of values, which is also the **safe** way to pass values into SQL.
- \`timed_lookup\` runs the lookup 20 times and reports the average in milliseconds. Then it asks for the **query plan**.
- \`CREATE INDEX idx_urls_code ON urls (code)\` builds a B-tree index on \`code\`. Then we time again.

The **query planner** is the part of the database that decides *how* to run a query: scan, or use an index? **EXPLAIN** asks it to show its plan (SQLite spells it \`EXPLAIN QUERY PLAN\`). Real output:

\`\`\`text
no index  :   23.052 ms per lookup   plan: SCAN urls
with index:    0.003 ms per lookup   plan: SEARCH urls USING INDEX idx_urls_code (code=?)
\`\`\`

- \`SCAN urls\` = full table scan. 🐌
- \`SEARCH ... USING INDEX\` = the B-tree was used. ⚡

From 23 ms to 0.003 ms: about **7,700 times faster** (23.052 ÷ 0.003). On disk with a billion rows, the scan would take minutes; the index lookup, a few page reads.

Other databases word it differently (PostgreSQL, another popular database, says \`Seq Scan\` versus \`Index Scan\`), but the move is always the same: **run EXPLAIN and look for a scan**. 🔍`,words:["SQLite","query planner","EXPLAIN","PostgreSQL"],quiz:{q:"EXPLAIN shows `SCAN orders` for `WHERE customer_id = 7`. What does that tell you?",options:["The database is reading the whole orders table: no index is helping","The index is being used","The query has a typo"],answer:0,why:"SCAN means a full table scan. If this query is frequent and slow, an index on customer_id (then EXPLAIN again to see SEARCH) is the usual fix."}},{emoji:"💸",title:"What indexes cost",explain:{what:"Indexes cost disk space and slow down every insert, update and delete, because each index must be updated too.",how:"An index is a sorted copy of some columns. Whenever a row changes, the database must also find and update its entry in every index, so more indexes mean more work per write.",why:"Indexing everything makes writes crawl. Index only the columns your queries filter and join on, and you get fast reads without paying for useless indexes."},body:`Indexes aren't free. Every index is a **second copy** of the indexed columns, kept sorted. So:
1. They take **disk space**.
2. Every **insert, update and delete** on those columns must also update **every** index. Writes get slower.

Real timing for inserting 300,000 rows into a four-column table:

\`\`\`text
0 indexes: 0.16 s to insert 300,000 rows
1 indexes: 0.29 s to insert 300,000 rows
4 indexes: 0.61 s to insert 300,000 rows
\`\`\`

| Indexes | Time | Compared with none |
|---|---|---|
| 0 | 0.16 s | 1× |
| 1 | 0.29 s | about 1.8× |
| 4 | 0.61 s | about **3.8×** slower 🐢 |

So the rule is: **index the columns you actually filter and join on**, not everything. (To **join** is to combine rows from two tables that match, like orders with their customers.)

Some special kinds worth knowing:
- A **primary key** is the column that uniquely identifies each row (like \`id\`). It's indexed automatically.
- A **unique index** (\`CREATE UNIQUE INDEX\`) also guarantees no two rows share a value. That's how a link shortener guarantees custom short codes are never duplicated.
- A **foreign key** is a column that points at a row in another table (like \`orders.customer_id\` pointing at \`customers.id\`). Foreign keys often **aren't** indexed automatically, and forgetting to index them is a classic cause of slow joins.

| Index helps | Index costs |
|---|---|
| fast lookups, ranges, sorting | disk space |
| unique guarantees | slower inserts, updates, deletes |

Interview phrase: *"Indexes trade write speed and space for read speed."* ⚖️`,words:["queries","join","primary key","unique index","foreign key"],quiz:{q:"A table has 4 indexes and inserts have become slow. Why?",options:["Indexes make the disk slower","Each insert must also update all 4 sorted index structures","Inserts always get slower over time"],answer:1,why:"Every index is a separate sorted structure that must stay in sync. Four indexes means four extra updates per inserted row."}},{emoji:"📇",title:"Composite indexes: column order matters",explain:{what:"A composite index sorts by its first column, then by the next within each value, so it can only be used from the left.",how:"An index on (user_id, created_at) groups rows by user_id, then orders by created_at inside each group. Queries on user_id, or user_id plus created_at, can jump straight in; a query on created_at alone finds its rows scattered and must scan.",why:"Choosing the column order to match how you query decides whether a slow query becomes fast, and EXPLAIN shows whether you got it right."},body:`A **composite index** covers several columns in a fixed order: sorted first by the first column, then by the second **within** each first-column value. Exactly like a phone book sorted by surname, then first name. 📇

Can a phone book help you find:
- everyone named **Smith**? ✅ They're all together.
- **Smith, Sam**? ✅ Together, and sorted by first name inside.
- everyone named **Sam** (any surname)? ❌ They're scattered across every surname. You'd read the whole book.

That's the **leftmost-prefix rule**: an index on (a, b) helps queries filtering on a, or on a and b, but **not on b alone**. Proof in SQLite:

\`\`\`python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE clicks (id INTEGER PRIMARY KEY, user_id INTEGER, created_at TEXT)")
db.execute("CREATE INDEX idx_user_time ON clicks (user_id, created_at)")

for sql in [
    "SELECT * FROM clicks WHERE user_id = 7",
    "SELECT * FROM clicks WHERE user_id = 7 AND created_at > '2026-11-01'",
    "SELECT * FROM clicks WHERE created_at > '2026-11-01'",
]:
    plan = db.execute("EXPLAIN QUERY PLAN " + sql).fetchall()[0][-1]
    print(f"WHERE {sql.split('WHERE ')[1]:<48} -> {plan}")
\`\`\`

The index is on \`(user_id, created_at)\`. The **for loop** asks for the plan of three queries. Real output:

\`\`\`text
WHERE user_id = 7                                      -> SEARCH clicks USING COVERING INDEX idx_user_time (user_id=?)
WHERE user_id = 7 AND created_at > '2026-11-01'        -> SEARCH clicks USING COVERING INDEX idx_user_time (user_id=? AND created_at>?)
WHERE created_at > '2026-11-01'                        -> SCAN clicks
\`\`\`

\`user_id\` alone: index ✅. Both: index ✅. \`created_at\` alone: **SCAN** ❌. Column order matters! ("Covering" means the index already holds every column the query needs, so the table isn't read at all.)

Indexes also **don't help** when:
- the query wraps the column in a function: \`WHERE lower(email) = ...\` needs an index on \`lower(email)\` itself,
- the pattern starts with a wildcard: \`LIKE '%abc'\` (the sort order is by first letters, and you don't know the first letters),
- the table is tiny, so scanning is cheaper anyway.`,words:["composite index","leftmost-prefix rule","for loop"],quiz:{q:"You have an index on `(customer_id, status)`. Which query will NOT use it?",options:["`WHERE customer_id = 5`","`WHERE customer_id = 5 AND status = 'open'`","`WHERE status = 'open'`"],answer:2,why:"The leftmost-prefix rule: the index is grouped by customer_id first, so open orders are scattered across every customer. A query on status alone must scan."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Skipping DNS or TLS in the "type a URL" walkthrough**, or getting the order wrong. It's **DNS, then TCP, then TLS, then HTTP**.
2. **Saying HTTPS hides everything.** It hides the contents, not which host you connected to.
3. **Using GET for actions that change data.** Robots, browsers fetching ahead, and retries will repeat it.
4. **Blindly retrying POST** after a timeout. Use idempotency keys, or make the operation idempotent.
5. **Treating every error as retryable.** 429 and 503 mean "later"; 400 will fail forever.
6. **Adding an index for every column.** Writes slow down and space grows. Index what you filter and join on.
7. **Wrong composite order.** An index on \`(created_at, user_id)\` doesn't help \`WHERE user_id = 7\`. Put the column you always filter on first.
8. **Guessing instead of running EXPLAIN.** The planner may ignore your index. Check the plan.`,quiz:{q:"A teammate adds an index on `(created_at, user_id)` to speed up `WHERE user_id = 7`. EXPLAIN still says SCAN. Why?",options:["Indexes never work in SQLite","The index is grouped by created_at first, so it can't help a query on user_id alone","The table is too big"],answer:1,why:"Leftmost-prefix rule. The query filters only on user_id, which isn't the first column. An index on (user_id, created_at) would work."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**"What happens when you type a URL and press enter?"** Walk the chain in order, one or two sentences each:
> *"DNS turns the hostname into an IP address, cached for the TTL. TCP does the three-way handshake to get a reliable, ordered byte stream. TLS checks the server's certificate and encrypts everything after. Then HTTP: a request line, headers and the session cookie, since HTTP is stateless; the server returns a status line, headers and the HTML body."*

Then say **where caching happens**: browser, DNS resolvers, CDN, server.

**"This query is slow."**
> *"I'd run EXPLAIN, look for a full scan on the filtered column, add a B-tree index on it, and mention that it slows writes and that composite indexes are used left to right."*

In any system design, when you draw a database, **name the column you'd index** and why it matches how the data is looked up.

**Follow-ups to expect:**

| Question | Strong answer |
|---|---|
| *"Why should PUT be idempotent and POST not?"* | PUT sets a resource to a given state; POST creates a new one. Idempotent requests can be retried safely after a timeout; 429 or 503 say when to retry. |
| *"What does an index cost?"* | Space and slower writes, since every index is updated on every change. |
| *"Why is a B-tree so shallow?"* | Hundreds of keys per page, so four levels cover a billion rows. |
| *"How do you know the index is used?"* | EXPLAIN: look for SEARCH or Index Scan, not SCAN. |`,quiz:{q:"An interviewer asks why GET should be idempotent. Best answer?",options:['"It only reads, so repeating it changes nothing; that lets browsers, proxies and clients retry it safely after a timeout."','"Because GET is faster."',`"Because GET can't have headers."`],answer:0,why:"It defines the property and connects it to the practical payoff: safe automatic retries when a response is lost."}},{emoji:"🏁",title:"Recap: from the click to the row",body:`- 🗺️ **Page journey:** DNS (name → IP, cached for the TTL) → TCP (three-way handshake, ordered reliable stream) → TLS (verify the certificate, encrypt) → HTTP (request with headers and cookie; status line, headers, body).
- 🍪 HTTP is **stateless**; identity rides on every request in a **cookie** or **token**.
- 🔁 **Idempotent** requests (GET, PUT, DELETE) can be retried safely after a timeout; **POST** may duplicate, so use an **idempotency key**. **429** and **503** signal "retry later".
- 🐌 Without an index, a lookup **scans** every row: **O(n)**.
- 🌳 A **B-tree** index takes **O(log n)** page reads: about **4** for a billion rows.
- 💸 Indexes **cost space and slow writes**, because each one is updated on every change.
- 📇 **Composite** indexes are used **left to right**.
- 🔍 **EXPLAIN** shows whether the database scans or searches an index.

Next up: the **✅ Check** step. Walk the journey and the index in your own words, and you're ready! 🎉`,quiz:{q:"Last one! What does a B-tree index change about a lookup on a billion rows?",options:["Nothing, it just uses more space","It makes writes faster","It replaces reading every row with a handful of page reads, at the cost of space and slower writes"],answer:2,why:"A full scan is O(n); a B-tree lookup is O(log n), about 4 levels for a billion rows. The price is extra space and slower inserts, updates and deletes."}}],glossary:[{term:"browser",meaning:"The app you use to visit websites, such as Chrome, Safari or Firefox."},{term:"network",meaning:"Computers connected so they can send each other data."},{term:"internet",meaning:"The worldwide network of networks."},{term:"packet",meaning:"A small chunk of data sent across a network. Big messages are split into many packets."},{term:"IP address",meaning:"The numeric address of a machine on a network, such as 93.184.215.14."},{term:"port",meaning:"A number picking which program on a machine receives the data. Secure web traffic uses 443."},{term:"server",meaning:"A computer or program that waits for requests and answers them, such as the one running a website."},{term:"client",meaning:"The program that sends requests to a server, such as your browser or a phone app."},{term:"protocol",meaning:"An agreed set of rules for how two programs talk to each other."},{term:"hostname",meaning:"A human-friendly name for a machine on the internet, such as example.com."},{term:"domain",meaning:"A name on the internet such as example.com, used to find a site's address."},{term:"DNS",meaning:"Domain Name System: the internet's directory, turning hostnames into IP addresses."},{term:"operating system",meaning:"The master program that runs the computer and other programs, such as macOS or Linux."},{term:"resolver",meaning:"A DNS server that looks names up on your behalf, run by your internet provider or a public service."},{term:"TTL",meaning:"Time to live: how long a cached answer may be reused before it must be fetched again."},{term:"cache",meaning:"A stored copy of an answer, kept so it doesn't have to be fetched or worked out again."},{term:"caching",meaning:"Keeping stored copies of answers and reusing them instead of fetching them again."},{term:"UDP",meaning:"A simple protocol that sends packets with no ordering or resending. Fast; used for DNS lookups and video calls."},{term:"TCP",meaning:"Transmission Control Protocol: turns unreliable packets into a reliable, ordered stream of bytes between two programs."},{term:"byte",meaning:"A small unit of data, about enough for one letter."},{term:"handshake",meaning:"A short exchange of messages to set up a connection before real data flows."},{term:"three-way handshake",meaning:"TCP's set-up: SYN, SYN-ACK, ACK, agreeing on starting numbers for both directions."},{term:"TLS",meaning:"Transport Layer Security: encryption and identity checking on top of TCP."},{term:"HTTPS",meaning:"HTTP sent inside a TLS-encrypted connection. The padlock in your browser."},{term:"encryption",meaning:"Scrambling data so only someone with the right key can read it."},{term:"certificate",meaning:"A website's digital ID card, signed by a certificate authority, proving it really is that site."},{term:"certificate authority",meaning:"An organisation browsers already trust to sign website certificates. Often shortened to CA."},{term:"URL",meaning:"A web address, such as https://example.com/feed."},{term:"scheme",meaning:"The first part of a URL, like https, saying which rules to use."},{term:"path",meaning:"The part of a URL after the host, such as /feed, saying which page you want."},{term:"HTML",meaning:"The text format web pages are written in."},{term:"HTTP",meaning:"Hypertext Transfer Protocol: the request-and-response language of the web."},{term:"CDN",meaning:"Content delivery network: a worldwide set of caching servers that serve copies of content from near the user."},{term:"proxy",meaning:"A machine that forwards requests on a client's behalf, sometimes caching or retrying them."},{term:"request",meaning:"The message a client sends saying what it wants."},{term:"response",meaning:"The message a server sends back with the answer."},{term:"method",meaning:"The verb of an HTTP request: GET, POST, PUT, PATCH or DELETE."},{term:"header",meaning:"A Name: value line of extra information on a request or response, such as Content-Type: text/html."},{term:"body",meaning:"The main content of an HTTP message, such as the HTML of a page."},{term:"status line",meaning:"The first line of an HTTP response, like HTTP/1.1 200 OK: version, status code and reason."},{term:"status code",meaning:"A three-digit number saying how a request went, such as 200 (OK) or 404 (Not Found)."},{term:"class",meaning:"In Python, a blueprint describing a kind of thing and the functions that belong to it."},{term:"function",meaning:"A named, reusable recipe of instructions in code."},{term:"thread",meaning:"A separate line of work running alongside the rest of a program, like a background helper."},{term:"socket",meaning:"A program's end of a network connection, used to send and receive data."},{term:"while loop",meaning:"Code that repeats as long as a condition stays true."},{term:"stateless",meaning:"Keeping no memory of earlier requests: each request must carry everything needed to answer it."},{term:"cookie",meaning:"A small piece of data a server asks the browser to store and send back on every later request."},{term:"session id",meaning:"A random label stored in a cookie that the server links to a logged-in user."},{term:"token",meaning:"A signed pass proving who you are, often sent in an Authorization header."},{term:"resource",meaning:"A thing a web service manages, such as one order, named by a path like /orders/42."},{term:"safe",meaning:"Describes a request that only reads and changes nothing, like GET."},{term:"REST",meaning:"The convention of giving each resource its own URL and using HTTP methods as the verbs on it."},{term:"redirect",meaning:"A response (3xx) telling the client to look somewhere else for what it asked for."},{term:"idempotent",meaning:"Having the same effect whether done once or many times, like pressing a lift button twice."},{term:"dictionary",meaning:"A Python collection of key-to-value pairs in curly brackets, like {42: '1 pizza'}."},{term:"global",meaning:"A Python word letting a function change a variable that lives outside it."},{term:"timeout",meaning:"Giving up waiting because no answer arrived in time."},{term:"retry",meaning:'Sending a request again, usually after a timeout or a "try later" response.'},{term:"idempotency key",meaning:"A unique id sent with a request (and every retry of it) so the server can spot repeats and not act twice."},{term:"API",meaning:"The set of requests a service accepts from other programs, like a payment company's menu of actions."},{term:"database",meaning:"A program that stores lots of information in an organised way so it can be searched and updated."},{term:"table",meaning:"Where a database keeps one kind of data, in rows and columns, like one sheet of a spreadsheet."},{term:"row",meaning:"One record in a database table, such as one short link."},{term:"column",meaning:"One named field in a database table, such as code or long_url."},{term:"SQL",meaning:"The language used to ask a database questions and change its data."},{term:"query",meaning:"A question sent to a database, usually written in SQL."},{term:"disk",meaning:"Long-term storage where data is kept even when the power is off. Slower than memory."},{term:"page",meaning:"In a database, a fixed-size block of the disk (often 4 or 8 KB) holding many rows. Reading one is the expensive step."},{term:"KB",meaning:"Kilobyte: about a thousand bytes."},{term:"full table scan",meaning:"Reading every row of a table to find the matching ones."},{term:"Big-O",meaning:"A way of describing how work grows as the input grows, written like O(n)."},{term:"O(n)",meaning:"Work that grows in step with the number of items: a thousand times the rows, a thousand times the work."},{term:"index",meaning:"A separate sorted structure built from one or more columns, each entry pointing at its row, like a book's index."},{term:"B-tree",meaning:"The shallow, wide, balanced tree of pages with sorted keys that almost all database indexes use."},{term:"node",meaning:"One box in a tree structure. In a B-tree, each node is a page holding sorted keys."},{term:"branch",meaning:"One of the paths leading down from a node in a tree to a node below it."},{term:"root",meaning:"The top node of a tree, where every search starts."},{term:"leaf",meaning:"A bottom node of a tree. In a B-tree index, leaves hold the keys and point at the rows."},{term:"O(log n)",meaning:"Work that grows very slowly, because each step narrows the search hugely. About 4 B-tree levels for a billion rows."},{term:"SQLite",meaning:"A small, self-contained database built into Python."},{term:"query planner",meaning:"The part of a database that decides how to run a query, for example scan the table or use an index."},{term:"EXPLAIN",meaning:"A command that asks the query planner to show its plan. SQLite spells it EXPLAIN QUERY PLAN."},{term:"PostgreSQL",meaning:"A popular, full-featured database used by many companies."},{term:"queries",meaning:"The plural of query: questions sent to a database."},{term:"join",meaning:"Combining rows from two tables that match, such as orders with their customers."},{term:"primary key",meaning:"The column that uniquely identifies each row of a table, like id. Indexed automatically."},{term:"unique index",meaning:"An index that also guarantees no two rows share the same value in its columns."},{term:"foreign key",meaning:"A column that points at a row in another table, like orders.customer_id. Often needs its own index."},{term:"composite index",meaning:"An index on several columns in a fixed order, sorted by the first, then the next within it."},{term:"leftmost-prefix rule",meaning:"A composite index on (a, b) helps queries filtering on a, or a and b, but not b alone."},{term:"for loop",meaning:"Code that repeats its indented lines once for each item in a list."}]};export{e as default};
