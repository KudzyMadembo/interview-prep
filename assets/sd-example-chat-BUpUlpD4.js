const e={id:"sd-example-chat",unitId:"design-worked-examples",order:4,title:"Worked example: chat and messaging",summary:"Chat is the design that forces the server to send data to a client without being asked, which ordinary request-and-response web traffic cannot do. This lesson walks the full interview for a WhatsApp-style app: why WebSockets replace polling, the registry that tracks which server each user is connected to, the exact message flow behind one tick and two ticks, and how sequence numbers and client ids deliver every message once and in order, even to a phone that was offline for an hour.",keyPoints:["Plain HTTP is client-initiated, so the server cannot push; polling from millions of devices is mostly wasted requests. WebSockets keep one open connection per device so the server can push instantly; long polling is the fallback.","Chat servers hold many long-lived connections, so a session registry maps each user to the server they are connected to.","Persist first, then acknowledge: one tick means the server stored it; two ticks means the recipient's device acknowledged it.","If the recipient is offline the message waits in the store and a push notification is sent; on reconnect the client fetches everything after its last sequence number.","Per-conversation sequence numbers give a single order; a client-generated message id lets the server drop duplicate retries, so delivery is at-least-once underneath but exactly-once on screen.",'Store messages partitioned by conversation id and sorted by message id so "messages after N" is one cheap range read.',"Group chat is the same fan-out choice as a news feed; presence uses heartbeats with a timeout."],body:"",resources:[{title:"Hello Interview: Design WhatsApp",url:"https://www.hellointerview.com/learn/system-design/problem-breakdowns/whatsapp",type:"article",free:!0},{title:"MDN: WebSockets API",url:"https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",type:"article",free:!0},{title:"System Design Primer (GitHub)",url:"https://github.com/donnemartin/system-design-primer",type:"article",free:!0}],video:{youtubeId:"vvhC64hQZMk",title:"WHATSAPP System Design: Chat Messaging Systems for Interviews",channel:"Gaurav Sen"},check:[{q:"Why is plain HTTP request-response the wrong transport for chat, and what does a WebSocket change about the server's responsibilities?",rubric:["HTTP is client-initiated so the server cannot push; polling from millions of devices is mostly wasted requests","WebSockets keep one open connection per device so the server can push instantly","Chat servers now hold many long-lived connections, so you need a registry mapping user to server","Long polling is the fallback where WebSockets are blocked"]},{q:"Walk through Alice sending a message to Bob when Bob is on a different chat server, and say where the single and double ticks come from.",rubric:["Alice's server persists the message to the store first, then acks Alice (one tick)","Look up Bob's server in the session registry and forward the message to it","Bob's server pushes to Bob and Bob's client acks; the delivered status is written back (two ticks)","If Bob is offline the message waits in the store and a push notification is sent"]},{q:"Bob's phone was offline for an hour. How does your design ensure he gets every message exactly once and in order when he reconnects?",rubric:["The message store is the source of truth, so nothing is lost while he is offline","Per-conversation sequence numbers give a total order","The client asks for messages since its last sequence number and de-duplicates on sequence","Mention the storage layout: partition by conversation id, clustered by message id, so the range read is cheap"]}],bites:[{emoji:"🔔",title:"Letterbox or doorbell?",body:`Imagine waiting for an important letter. 📬

**With only a letterbox**, you walk to the door again and again to check. Most trips are wasted: nothing there. Check less often and you save your legs, but the letter sits unread for longer.

**With a doorbell**, you sit down and relax. The moment something arrives, the postman rings and you know. 🔔

The ordinary web works like the letterbox: your browser asks, the website answers, and the website can **never speak first**. For a news site that's fine. For **chat**, where a message should pop up on your friend's phone within a second, it's hopeless.

A chat app needs the doorbell. And it must keep promises that feel simple to users but are hard to keep across thousands of machines:
- **no message is ever lost**,
- messages appear **in the order they were sent**,
- a message **never shows twice**,
- and a phone that was in airplane mode for an hour **catches up perfectly** when it reconnects. ✈️

This lesson walks through a WhatsApp-style design, from requirements to deep dives.

**You'll be able to:**
- explain why the ordinary web's "ask and answer" fails for chat, with numbers,
- trace exactly what happens between Alice pressing send and Bob's phone showing **two ticks** ✓✓,
- and explain how an offline phone gets every message **once and in order**.`,quiz:{q:'Why is the "letterbox" style a problem for chat?',options:["Letters are too long","The server can't speak first, so the phone must keep checking, wasting effort or getting messages late","Doorbells are more expensive"],answer:1,why:'If only the phone can start a conversation, it must keep asking "anything new?". Ask often and most checks are wasted; ask rarely and messages arrive late.'}},{emoji:"🍽️",title:"The cast: clients, servers and HTTP",explain:{what:"HTTP is the set of rules the normal web uses: the client always sends a request first and the server replies once.",how:"A phone sends a request, the server sends one response, and the exchange ends. The server cannot start a new exchange on its own.",why:"In chat, new messages arrive because of someone else, so the server needs to tell the phone without being asked, which plain HTTP can't do."},body:`Some words first.

- The **client** is the chat app on your phone. The diner. 🍽️
- A **server** is a program on a computer, usually in a **data centre** (a building full of computers), that receives messages and answers them. The kitchen.
- A **request** is a message asking for something; a **response** is the answer. The order and the plate.

The normal web uses **HTTP**: a fixed set of rules for how requests and responses are written. Its key feature, and the problem for chat:

> **In HTTP, the client always speaks first. The server replies once, then the conversation is over.**

\`\`\`text
[phone] --request: "any new messages?"--> [server]
[phone] <--response: "no"---------------- [server]
   (conversation over; the server can't call back)
\`\`\`

So if Alice sends Bob a message, Bob's server **has** it, but has no way to tell Bob's phone. It must wait for Bob's phone to ask. 😶

That's fine for loading a web page: you asked for it, you get it. It's a disaster for chat, where the whole point is that **someone else** decides when you get a message.

Everything in this lesson follows from fixing that one limitation.`,words:["client","server","data centre","request","response","HTTP"],quiz:{q:"In plain HTTP, who can start an exchange?",options:["Only the client","Only the server","Either one, at any time"],answer:0,why:"HTTP is client-initiated: the phone asks and the server answers. The server can't speak first, which is exactly the problem for chat."}},{emoji:"📬",title:"Polling: asking again and again",explain:{what:'Polling means the phone repeatedly asks the server "anything new?" on a timer.',how:'Every phone sends a request every second (or every few seconds), and the server answers, almost always with "nothing".',why:"With 10 million phones, polling every second is 10 million requests per second for about 23,000 real messages: 99.8 percent wasted. Polling less often makes messages late."},body:`The obvious workaround is **polling**: the phone asks *"anything new?"* on a timer, say every second. Walking to the letterbox every minute. 🚶

Let's do the arithmetic. Suppose **10 million phones** are online at once, each polling once per second:

| Step | Sum | Result |
|---|---|---|
| requests per second | 10,000,000 phones × 1 per second | **10 million per second** |
| messages actually sent per second (estimated later) | | about **23,000** |
| share of polls that find something | 23,000 ÷ 10,000,000 | about **0.2 percent** |
| share wasted | 100 − 0.2 | **99.8 percent** 🤯 |

Ten million requests every second, and almost all of them get the answer *"no"*. That's an enormous fleet of servers doing nothing useful.

**"Just poll less often!"** Try every 10 seconds:

| Poll every | Requests per second | How late can a message be? |
|---|---|---|
| 1 second | 10,000,000 | up to 1 second |
| 10 seconds | 10,000,000 ÷ 10 = 1,000,000 | up to **10 seconds** 🐌 |

Still a million mostly-empty requests a second, and now messages can be 10 seconds late, which breaks the "within a second" feel of chat.

Polling forces a bad trade: **waste** or **delay**. We need the doorbell.`,words:["polling"],quiz:{q:"10 million phones poll every 5 seconds. How many requests per second?",options:["50 million","2 million","5 million"],answer:1,why:"10,000,000 ÷ 5 = 2,000,000 requests per second, still mostly empty, and messages could be up to 5 seconds late."}},{emoji:"📞",title:"WebSockets: the doorbell",explain:{what:"A WebSocket is a connection the phone opens once and both sides keep open, so the server can send messages at any moment.",how:"The app opens a WebSocket on start-up; when a message for that user arrives, the server writes it straight down the open connection. Where WebSockets are blocked, long polling holds each request open until there's news.",why:"It delivers messages within milliseconds with no wasted requests, fixing polling's waste-or-delay trade-off. Long polling is the fallback."},body:`A **WebSocket** is a **connection** (an open line of communication between two machines) that the phone opens **once**, and both sides keep open. While it's open, **either side can send at any moment**. Like a phone call left open: no redialling. 📞

\`\`\`text
app starts:   [Bob's phone] ======== WebSocket stays open ======== [chat server]
later:        [chat server] --"Alice: hi"--> [Bob's phone]     (server speaks first!)
later:        [Bob's phone] --"hello!"-----> [chat server]
\`\`\`

Step by step:
1. When Bob opens the app, his phone opens one WebSocket to a chat server.
2. The connection stays open, quietly, for minutes or hours.
3. When a message for Bob arrives, the server simply **writes it down Bob's open connection**. It arrives within **milliseconds** (thousandths of a second).
4. No wasted "anything new?" requests at all. ✅

**The fallback: long polling.** Some networks, like strict office **firewalls** (security barriers that block certain kinds of traffic), don't allow WebSockets. Then use **long polling**: the phone asks *"anything new?"*, and the server **holds the request open** until there is something to say (or a time limit passes, say 30 seconds), then answers. The phone immediately asks again.

| | Polling | Long polling | WebSocket |
|---|---|---|---|
| server can tell phone at once? | no, waits for next poll | yes, answers the held request | yes |
| wasted requests | huge | few | none |
| when to use | avoid | fallback when WebSockets are blocked | default |

Long polling is like waiting **at** the letterbox until something drops in: less efficient than a doorbell, but no wasted trips.`,words:["WebSocket","connection","millisecond","firewall","long polling"],quiz:{q:"When would you fall back to long polling?",options:["When the phone is offline","When a network (like an office firewall) blocks WebSockets","When messages are very long"],answer:1,why:"Long polling works over ordinary HTTP, so it gets through networks that block WebSockets, while still avoiding constant empty polls."}},{emoji:"🏨",title:"New job for servers: the session registry",explain:{what:"A session registry is a fast lookup (kept in Redis) recording which chat server each online user is connected to.",how:"When a phone connects, its server records user -> server. To deliver a message, the sender's server looks up the recipient and forwards the message to the right server.",why:"Chat servers hold long-lived connections, and sender and recipient are often on different servers, so something must say where each user is."},body:`WebSockets change what a server does.

An ordinary web server handles a request and **forgets** it, like a shop assistant serving one customer then the next. A **chat server** instead holds **tens of thousands of open connections** for minutes or hours, like a switchboard operator with thousands of lines plugged in at once. ☎️

That creates a problem beginners often miss. With 100 chat servers, Alice might be connected to **server 1** and Bob to **server 7**. When Alice sends Bob a message, server 1 receives it. But Bob's open connection is on server 7! How does server 1 know where Bob is?

The answer is a **session registry**: a fast lookup table recording **which chat server each online user is connected to**. Like a hotel's guest list saying which room each person is in. 🏨

\`\`\`text
registry:   alice -> server 1
            bob   -> server 7
            cho   -> server 3
\`\`\`

It's kept in **Redis**: a very fast program that keeps data in memory (the computer's fast working space) and can be shared by all servers.

Step by step:
1. Bob's phone connects to server 7 (a **load balancer**, a traffic cop that spreads new connections across servers, picked it).
2. Server 7 writes \`bob -> server 7\` in the registry.
3. Alice's message arrives at server 1. Server 1 looks up Bob: server 7.
4. Server 1 forwards the message to server 7, which pushes it down Bob's connection.
5. When Bob disconnects, server 7 removes his entry.

The registry is what makes "how many chat servers do we have?" irrelevant to senders: they just look up where to go.`,words:["chat server","session registry","Redis","memory","load balancer"],quiz:{q:"Alice is on server 1, Bob on server 7. What does server 1 do with Alice's message for Bob?",options:["Looks up Bob in the session registry and forwards it to server 7","Sends it straight to Bob's phone","Waits for Bob to poll"],answer:0,why:"Only server 7 holds Bob's connection. The registry tells server 1 where Bob is, so it can forward the message there."}},{emoji:"🗣️",title:"Step 1: clarify the requirements",explain:{what:"The agreed needs: one-to-one and group chat, history, receipts, presence and push notifications; delivered within a second, never lost, in order, no duplicates.",how:"Ask about scope (groups, media, encryption) and write functional and non-functional lists. Defer media and encryption, but note them.",why:"The non-functional promises (never lost, ordered, no duplicates) are what make chat hard, and they drive the deep dives."},body:`Now the interview flow. First, agree what we're building: the **requirements**.

**Functional** (what it does):
- one-to-one chat;
- **group chat** up to, say, 500 members;
- message history;
- **receipts**: the ticks showing a message was sent, delivered and read ✓ ✓✓;
- **presence**: showing who's online or when they were last seen;
- **push notifications** when the app is closed: alerts sent through Apple's or Google's notification service that wake the phone and show "Alice: hi". 🔔

Questions to ask:
- **Photos and video?** Defer. They'd go to **object storage** (a cheap, durable service for big files) and the message would just carry a link.
- **End-to-end encryption?** (scrambling messages so only the sender and recipient can read them, not even the company). Note it; don't design it.

**Non-functional** (how well):
- delivery within about **a second** to online users;
- **never lose a message**;
- **consistent order** within a conversation: everyone sees the same order;
- **no visible duplicates**;
- favour **availability** (always answering) over strict, system-wide **consistency** (everyone seeing exactly the latest data at every instant). A tick appearing a second late is fine.

Notice how much is about **trust**: lost, out-of-order or doubled messages destroy trust in a chat app far more than a slightly slow one. Those promises become our deep dives.`,words:["requirements","group chat","receipts","presence","push notification","object storage","end-to-end encryption","availability","consistency"],quiz:{q:"Which is a NON-functional requirement for chat?",options:["Users can create groups","Users can see who's online","Messages are never lost and appear in order"],answer:2,why:"Non-functional requirements describe how well the system works. Groups and presence are features: functional requirements."}},{emoji:"🧮",title:"Step 2: estimate",explain:{what:"Rough numbers: about 23,000 messages per second, 200 GB of messages a day (73 TB a year), and about 100 chat servers for 10 million online users.",how:"Users × messages ÷ 86,400 for rate; messages × 100 bytes for storage; online users ÷ connections per server for server count.",why:"73 TB a year means the store must be sharded; 100 chat servers means senders need the registry to find recipients."},body:`A day has 86,400 seconds.

**Messages:**

| Step | Sum | Result |
|---|---|---|
| per day | 50 million daily users × 40 messages | 2 billion |
| per second | 2,000,000,000 ÷ 86,400 | about **23,000** |
| at **peak** (busiest moment) | several times that | maybe 70,000+ |

(That's the 23,000 we used to show polling wastes 99.8 percent.)

**Storage:** about 100 **bytes** per message (a byte holds about one letter), including **metadata** (information about the message: sender, time, status).

| Step | Sum | Result |
|---|---|---|
| per day | 2,000,000,000 × 100 bytes | 200,000,000,000 bytes = **200 GB** (gigabytes, billions of bytes) |
| per year | 200 GB × 365 | about 73,000 GB = **73 TB** (terabytes, thousands of GB) |

73 TB a year won't fit on one machine for long. So the store needs **sharding**: splitting the data across many machines, each holding one slice.

**Connections:** suppose **10 million** users are online at once, and one chat server can hold about **100,000** open WebSockets.

| Step | Sum | Result |
|---|---|---|
| chat servers needed | 10,000,000 ÷ 100,000 | **100**, plus spares |

So: about 100 chat servers (which is why the session registry matters), a sharded message store, and 23,000 messages a second to route. 📐`,words:["peak","byte","metadata","GB","TB","sharding"],quiz:{q:"20 million users are online at once and each chat server holds 100,000 connections. How many chat servers?",options:["2,000","20","200"],answer:2,why:"20,000,000 ÷ 100,000 = 200 chat servers, plus spares for failures and peaks."}},{emoji:"📜",title:"Step 3: the API",explain:{what:"The chat API: over the WebSocket, send, ack, message and delivered; over HTTP, a catch-up call fetching messages after a sequence number.",how:"The sender's phone sends with its own message id; the server acks with a sequence number (one tick); the recipient's phone acks delivery (two ticks); offline phones fetch afterSeq.",why:"Ticks are acknowledgements made visible, and sequence numbers give every message a place in one agreed order, which makes catching up simple."},body:`An **API** is the list of messages a service accepts and what each returns: the menu. 📜 Chat has **two kinds**.

**Over the WebSocket** (both directions, instant):

\`\`\`text
client -> server:  send {clientMsgId, conversationId, text}
server -> client:  ack  {clientMsgId, seq}                (one tick)
server -> client:  message {conversationId, seq, sender, text}
client -> server:  delivered {conversationId, seq}         (leads to two ticks for the sender)
\`\`\`

Line by line:
1. **send**: Alice's phone sends a message. It includes \`clientMsgId\`, an id **the phone itself** made up for this message (why comes later), and which conversation it's in.
2. **ack**: short for **acknowledgement**, a short reply saying *"I got it"*. The server confirms, and tells Alice the message's **sequence number** (\`seq\`): a counter per conversation (1, 2, 3...) stamped on each message so everyone agrees on the order. This becomes **one tick** ✓.
3. **message**: the server pushes a message to Bob's phone.
4. **delivered**: Bob's phone acks back. That becomes **two ticks** ✓✓ on Alice's screen.

So the ticks are just acks made visible. 👀

**Over ordinary HTTP**, for catching up and scrolling back through history:

\`\`\`text
GET /conversations/{id}/messages?afterSeq=118&limit=100  -> [messages with seq > 118]
\`\`\`

**GET** is the HTTP request type for fetching. This says: *"give me up to 100 messages in this conversation with a sequence number after 118."* That's how a phone that was offline catches up, as we'll see.`,words:["API","ack","sequence number","GET"],quiz:{q:"In this design, what does ONE tick tell Alice?",options:["The server acknowledged it (and, as we'll see, stored it)","Bob has read the message","Bob's phone is switched on"],answer:0,why:"One tick comes from the server's ack. Two ticks come later, when Bob's phone acknowledges delivery."}},{emoji:"🗄️",title:"Step 4: the data model",explain:{what:"Messages live in a wide-column store, partitioned by conversation id and sorted by sequence number.",how:`The partition key puts all of a conversation's messages on one machine; the sort key keeps them in seq order, so "after seq 118" is one range read.`,why:"Chat always reads one conversation in order, so this layout makes catch-up and history one cheap read, and it spreads 73 TB a year across many machines."},body:`How are messages stored?

\`\`\`text
messages     partition key: conversation_id     sort key: seq
             fields: sender_id, client_msg_id, text, media_key, created_at, status
conversations(conversation_id, member_ids, last_seq)
registry     (Redis)  user_id -> chat_server_id    (only for online users)
\`\`\`

Chat messages have a very particular pattern:
- written **once**, never edited (in our scope);
- always read **in order, per conversation**: "show me conversation 42, from message 118 onwards".

A **wide-column store** (a type of database built to spread huge amounts of data over many machines; **Cassandra** is the famous example) fits this perfectly, thanks to two settings:

- The **partition key** decides **which machine** holds a row. Using \`conversation_id\` means **all of one conversation's messages live together** on the same machine. 📦
- The **sort key** decides the **order rows are kept in** on that machine. Using \`seq\` means messages are stored already sorted by sequence number.

So *"give me conversation 42 after seq 118"* becomes **one cheap read** of a run of neighbouring rows: go to the right machine, find 118, read forwards. That's called a **range read**. Like a filing cabinet with one drawer per conversation and the letters already in date order. 🗂️

\`\`\`text
machine holding conversation 42:
  seq 115 | seq 116 | seq 117 | seq 118 | seq 119 | seq 120 | seq 121
                                         ^------- read from here --->
\`\`\`

A **relational database** (classic tables of rows and columns) works fine at small scale. You switch when one machine can't hold 73 TB a year.`,words:["database","wide-column store","Cassandra","partition key","sort key","range read","relational database"],quiz:{q:"Why partition messages by conversation id?",options:["So one conversation's messages all live together, making in-order reads cheap","So each message lives on a random machine","Because conversation ids are short"],answer:0,why:"Keeping a whole conversation on one machine, sorted by seq, means reading a stretch of history is one range read instead of searching everywhere."}},{emoji:"🗺️",title:"Step 5: the high-level design",explain:{what:"The high-level design: phones on WebSockets to chat servers, which persist to the message store, look up the registry, forward between servers, and call a notification service for offline users.",how:"The sender's chat server saves the message, finds the recipient's server in the registry and forwards it there; if the recipient is offline it triggers a push notification instead.",why:"Drawing every component with a one-line job shows the full flow before diving into the exact order of steps."},body:`Here's the whole picture:

\`\`\`text
[Alice's phone]==WebSocket==[Chat server 1]                     [Chat server 7]==WebSocket==[Bob's phone]
                                 |   \\                               ^
                                 |    \\--(lookup bob)--> [Registry]  |
                                 |                                   |
                                 +--(persist)--> [Message store]     |
                                 +--------(forward to server 7)------+
                                 |
                                 +--(bob offline?)--> [Notification service] --> Apple/Google push
[Presence service] <-- heartbeats from all phones
\`\`\`

Reading it piece by piece:
- **Alice's phone** and **Bob's phone** each hold one WebSocket to some chat server.
- **Chat server 1** receives Alice's message and does three things: saves it to the **message store** (the database of all messages), looks Bob up in the **registry**, and forwards it to Bob's server.
- **Chat server 7** pushes it down Bob's connection.
- The **notification service** handles users who aren't connected: it asks Apple or Google to send a push notification.
- The **presence service** tracks who's online (more on this later).

Every box has a job you can explain in one sentence. That's a good sign in an interview. ✅

The arrows on the diagram hide an important question: in **what order** do these things happen, and what does Alice see at each moment? That's the next bite, and it's the heart of the interview.`,words:["message store","notification service","presence service"],quiz:{q:"Which component sends an alert when Bob's app is closed?",options:["The presence service","The notification service, via Apple or Google","Chat server 7"],answer:1,why:"If Bob has no open connection, the notification service asks Apple's or Google's push service to wake his phone with an alert."}},{emoji:"✉️",title:'Step 6: trace Alice sending "hi" to Bob',explain:{what:"The exact sequence of steps from Alice pressing send to two ticks.",how:"Alice's phone sends with its own id; server 1 assigns seq 119, stores the message, then acks (one tick); looks up Bob, forwards to server 7, which pushes to Bob; Bob's phone acks delivery, recorded and relayed to Alice (two ticks).",why:"Being able to say where each tick comes from proves you understand the flow, and it's the most common chat interview question."},body:`Every step, in order, and what Alice sees at each:

| # | Where | What happens | What Alice sees |
|---|---|---|---|
| 1 | Alice's phone | Makes up \`clientMsgId = a7f3\`, shows "hi" with a clock icon 🕐, sends it over its WebSocket to chat server 1 | clock |
| 2 | Server 1 | Gives it the next seq for this conversation (**119**) and **writes the message to the store** | clock |
| 3 | Server 1 | **Only after the write succeeds**, sends ack \`{a7f3, seq 119}\` to Alice | **one tick** ✓ |
| 4 | Server 1 | Looks up Bob in the registry: \`bob -> server 7\` | one tick |
| 5 | Server 1 | Forwards the message to server 7 (directly, or via a queue between servers) | one tick |
| 6 | Server 7 | Pushes the message down Bob's WebSocket | one tick |
| 7 | Bob's phone | Shows it, and replies \`delivered {seq 119}\` | one tick |
| 8 | Server 7 | Records "delivered" in the store and notifies Alice via server 1 | **two ticks** ✓✓ |

So:
- 🕐 **clock** = my phone hasn't heard back from the server yet;
- ✓ **one tick** = the server has **stored** it;
- ✓✓ **two ticks** = **Bob's phone** has acknowledged it.

(Read receipts, the blue ticks, work the same way: Bob's phone sends "read {seq 119}" when he opens the chat.)

Steps 2 and 3 are in that order **on purpose**. That order is the single most important safety rule in the design, and it gets its own bite next. 👉`,words:["clientMsgId"],quiz:{q:"At step 6, the message is on its way to Bob. What does Alice see?",options:["A clock","Two ticks","One tick"],answer:2,why:"The server stored and acked the message at step 3 (one tick). Two ticks only appear after Bob's phone acknowledges at step 7 and that's relayed back."}},{emoji:"💾",title:"Persist first, then acknowledge",explain:{what:"Persist first, then acknowledge: the server saves the message permanently before sending the one-tick ack.",how:"Write to the message store; only when the write succeeds, ack the sender. If anything crashes before the ack, the sender simply resends.",why:"Acking before saving can lose a message the user was told was safe. Persisting first makes the store the source of truth: anything acknowledged is guaranteed to be there."},body:`The rule: **persist first, then acknowledge**. To **persist** means to save permanently, so it survives a crash. The server must save the message **before** telling Alice "got it".

Why? Imagine doing it the other way round:

| Step | Ack first (wrong ❌) | Persist first (right ✅) |
|---|---|---|
| 1 | send ack to Alice: one tick | write message to store |
| 2 | **server crashes** 💥 | **server crashes** 💥 |
| 3 | message was never saved | message is safely stored |
| result | Alice sees a tick for a message that **no longer exists**. Bob never gets it. | Alice saw no tick, so her phone resends. No harm. |

With ack-first, a crash at the wrong moment **loses an acknowledged message**: the app promised Alice it was safe, and lied. 😱 With persist-first, the worst a crash can do is make Alice's phone send again (and we'll make resending harmless soon).

Because the store is always written first, it becomes the **source of truth**: the one place whose contents are, by definition, correct and complete. **Anything acknowledged is in the store.** Everything else (what's on Bob's screen, what's in a server's memory, which messages are in flight) can be lost and rebuilt from it.

That one idea makes the rest easy:
- Bob offline? The message is in the store. Nothing lost.
- Chat server crashes? Its phones reconnect elsewhere and re-fetch from the store.
- Phone replaced? Download history from the store.

Persist, then ack. Say it in the interview. 💪`,words:["persist","source of truth"],quiz:{q:"A server acks Alice's message, then crashes before saving it. What's the result?",options:["Nothing, the ack saves it","Alice sees a tick, but the message is lost forever","Bob receives it twice"],answer:1,why:"The ack promised the message was safe, but it never reached the store. That's why the rule is persist first, then ack."}},{emoji:"📴",title:"When Bob is offline",explain:{what:"What happens when the recipient isn't connected: the message waits in the store, a push notification is sent, and the phone catches up when it reconnects.",how:"The registry lookup finds no entry, so the server triggers a push notification. On reconnect, the phone fetches all messages after its last sequence number and then acks delivery.",why:"Because messages are persisted first, offline needs no special system: nothing is lost, and catching up is the normal fetch-after-seq call."},body:`Bob's phone is off, or the app is closed. What happens at step 4, when server 1 looks him up?

**There's no registry entry for Bob.** He isn't connected anywhere.

Step by step:
1. The message is **already safely in the store** (we persisted first!). So nothing is lost. ✅
2. Server 1 asks the **notification service** to send a **push notification**: "Alice: hi". The notification service hands it to Apple's or Google's push service, which can wake a phone even when the app is closed. 🔔
3. Alice keeps **one tick**. She knows the server has it; she doesn't yet know Bob's phone has it.
4. Later, Bob opens the app. His phone opens a WebSocket, registers (\`bob -> server 4\`, say), and **catches up**: it asks for everything after the last sequence number it has.
5. Once his phone has the message, it sends \`delivered\`, and Alice finally sees **two ticks**. ✓✓

\`\`\`text
Bob offline:   [Server 1] --lookup bob--> [Registry]: (no entry)
                   |
                   +--> [Notification service] --> Apple/Google --> 🔔 on Bob's lock screen
                   (message already in [Message store], waiting)

Bob returns:   [Bob's phone] --"messages after seq 118?"--> [Message store] --> 119, 120, ...
\`\`\`

Notice what we **didn't** need: a special "offline messages" system. Offline isn't a special case at all. The store already holds the message; the phone just fetches what it's missing. That's the power of the source of truth. 🧘`,quiz:{q:"Bob is offline when Alice sends a message. Where does the message wait?",options:["In Alice's phone until Bob comes online","In the registry","In the message store, which already holds it"],answer:2,why:"The message was persisted before the ack, so it's already in the store. Bob's phone fetches it when it reconnects."}},{emoji:"🔢",title:"Ordering: sequence numbers, not clocks",explain:{what:"Each conversation has its own sequence number, handed out by one place, and everyone displays messages in seq order.",how:"The conversation's partition (or a single writer) assigns 117, 118, 119 to new messages. Phones sort by seq, and a gap like 117 then 119 tells them to fetch 118.",why:"Server clocks drift, so timestamps can put messages in the wrong order. A single counter per conversation gives one order everyone agrees on and makes missing messages obvious."},body:`Everyone must see a conversation in **the same order**. The tempting idea: sort by **timestamp** (the time each message was stamped). Why not?

Because every server has its **own clock**, and clocks **drift**: they slowly run fast or slow, by milliseconds or more. This is called **clock drift**. ⏰

\`\`\`text
Server 1's clock is 30 ms fast.  Server 2's clock is correct.

Real time 12:00:00.000  Alice sends "Are you free?"  via server 1 -> stamped 12:00:00.030
Real time 12:00:00.010  Bob replies "Yes!"           via server 2 -> stamped 12:00:00.010

Sorted by timestamp:  "Yes!" then "Are you free?"   <- wrong order! 🙃
\`\`\`

**The fix: a sequence number per conversation.** One place hands out the numbers for each conversation: the conversation's partition in the store, or a single writer responsible for that conversation. Each new message gets the next number: 117, 118, 119.

- Everyone **displays by seq**, so everyone sees **the same order**, whatever their clocks say. ✅
- A **gap** reveals a missing message. If a phone sees 117 then 119, it knows 118 is missing and fetches it. 🕳️

| Phone receives | Conclusion |
|---|---|
| 117, 118, 119 | complete, in order |
| 117, 119 | 118 is missing: fetch it |
| 119, 118 (out of order) | fine: show as 118, 119 |

**An alternative** is a time-ordered unique id generator: each id combines the time, the machine's number and a counter, giving roughly sortable ids without any coordination. That's handy at huge scale, but a per-conversation seq is simpler to reason about for chat.`,words:["timestamp","clock drift","gap"],quiz:{q:"A phone has seqs 50, 51 and 53. What should it do?",options:["Nothing, it's complete","Fetch 52, because the gap shows it's missing","Delete 53"],answer:1,why:"Sequence numbers have no gaps when complete. Seeing 51 then 53 means 52 is missing, so the phone fetches it."}},{emoji:"👯",title:"Duplicates: at-least-once, exactly-once on screen",explain:{what:"Retries can create duplicate messages; a client-generated message id lets the server recognise a repeat and drop it.",how:"The phone sends the same clientMsgId on every retry. A unique index on (conversation_id, client_msg_id) makes the server re-ack the original seq instead of storing a second copy.",why:"Lost acks make retries inevitable, so delivery is at-least-once underneath. De-duplicating by client id (and by seq on the phone) makes it exactly-once on screen."},body:`How can a message appear twice? Like this:

1. Alice sends "hi". The server stores it (seq 119).
2. The ack is **lost** in a tunnel. 🚇
3. Alice's phone hits its **timeout** (the longest it will wait for a reply) and does a **retry**: it sends "hi" again.
4. Without protection, the server stores a **second** copy as seq 120. Bob sees "hi" twice. 🙃

The phone can't tell "my message never arrived" from "it arrived, but the ack got lost". So retries are **inevitable**, and the server must make them harmless.

**The fix: the client-generated id** (\`a7f3\`). Alice's phone makes it up **once** per message and reuses it on every retry.
- The server keeps a **unique index** on \`(conversation_id, client_msg_id)\`: a database rule that refuses to store the same pair twice. 🚫
- When the resend arrives with \`a7f3\`, the server recognises it, **doesn't store a new copy or assign a new seq**, and simply re-sends the original ack: \`{a7f3, seq 119}\`.

| Attempt | clientMsgId | Already stored? | Server does |
|---|---|---|---|
| 1 | a7f3 | no | stores as seq 119; ack lost |
| 2 (retry) | a7f3 | **yes** | re-acks seq 119, stores nothing ✅ |

That makes sending **idempotent**: doing it twice has the same effect as once. The general skill is to **de-duplicate**: spot and drop repeated copies.

So underneath, delivery is **at-least-once**: we keep retrying until acknowledged, so a message may travel twice. But on screen it's **exactly-once**, because duplicates are dropped by client id on the server and by seq on the phone. 🎯`,words:["timeout","retry","unique index","idempotent","de-duplicate","at-least-once","exactly-once"],quiz:{q:`Alice's phone resends "see you at 6" with the same client id after a lost ack. What does the server do?`,options:["Finds the existing message by its client id, stores nothing new, and re-sends the original ack","Stores it again with a new seq","Rejects it with an error"],answer:0,why:"The unique index reveals it's a repeat. Re-acking with the original seq gives Alice her tick, and Bob still sees the message once."}},{emoji:"🐍",title:"Catching up in code",explain:{what:"A Python function a phone runs on reconnect: fetch messages after its last seq, skip ones it already has, and return the conversation in seq order with a new bookmark.",how:"Loop over fetched messages, skip any seq already in the local dictionary, add the rest, sort by seq, and take the highest seq as the new last_seq.",why:"Keying by seq makes duplicates impossible and sorting by seq gives the agreed order, so every message appears once and in order after any outage."},body:'Bob\'s phone remembers the highest seq it has shown for each conversation, say **118**. On reconnect it asks for everything after that, and combines the results **by seq**, ignoring anything it already has. Here it is in **Python** (a programming language that reads almost like English):\n\n```python\ndef catch_up(local, last_seq, fetch_after):\n    for msg in fetch_after(last_seq):\n        if msg["seq"] in local:\n            continue\n        local[msg["seq"]] = msg\n    ordered = [local[s] for s in sorted(local)]\n    new_last = max(local) if local else last_seq\n    return ordered, new_last\n```\n\nLine by line:\n- `def catch_up(...)`: `def` starts a **function**, a named reusable recipe. Its inputs: `local`, the phone\'s stored messages for one conversation; `last_seq`, the bookmark (118); and `fetch_after`, the tool for asking the server.\n- `local` is a **dictionary**: a lookup table from a key to a value, here from **seq** to message, like `{117: ..., 118: ...}`. Keying by seq means the same seq can\'t be stored twice: duplicates become impossible.\n- `fetch_after(last_seq)` stands for the HTTP call `GET ...?afterSeq=118`. The store answers with one range read, because messages are sorted by seq within the conversation\'s partition.\n- `for msg in ...:` is a **for loop**: repeat the indented lines once for each message returned.\n- `if msg["seq"] in local:` *"do we already have this seq?"* If so, **`continue`** means "skip the rest of this round and move on to the next message". That\'s the de-duplication.\n- Otherwise, store it: `local[msg["seq"]] = msg`.\n- `sorted(local)` gives the seq numbers in order, so `ordered` is the conversation in **the one agreed order**, however messages arrived.\n- `max(local)` is the highest seq held: the new bookmark for next time (or the old one if there are no messages).\n- `return` hands back both.',words:["Python","function","def","dictionary","for loop","if","continue","sorted","max","return"],quiz:{q:"Why does keying `local` by seq stop duplicates?",options:["Dictionaries delete old messages","A dictionary holds only one value per key, so the same seq can't be stored twice","Because seq numbers are random"],answer:1,why:"Each key appears once in a dictionary. A repeat of seq 121 maps to the same slot, and the code skips it anyway with continue."}},{emoji:"🧭",title:"Trace: Bob reconnects after an hour",explain:{what:"A step-by-step run of Bob's phone catching up after an hour offline, including an early live push that would otherwise cause a duplicate.",how:"The live push of 121 reveals a gap; the fetch after 118 returns 119, 120, 121; 119 and 120 are added, 121 is skipped as already present; new_last becomes 121.",why:"It shows the three guarantees working together: the store keeps everything, the seq orders it, and the seq check removes duplicates."},body:`Bob's phone holds seqs **117 and 118**. While he was offline, **119, 120 and 121** were stored. Just as he reconnects, a **live push** of 121 also arrives over his new WebSocket, **before** his catch-up fetch completes.

| Step | Event | local seqs | Action |
|---|---|---|---|
| 1 | start | 117, 118 | last_seq = 118 |
| 2 | live push of 121 arrives | 117, 118, 121 | **gap** detected: 119, 120 missing |
| 3 | fetch after 118 returns 119, 120, 121 | | |
| 4 | handle 119 | 117, 118, 119, 121 | added |
| 5 | handle 120 | 117 to 121 | added |
| 6 | handle 121 | 117 to 121 | already present: **skipped** ✅ |
| 7 | finish | 117 to 121 | new_last = 121, shown in order |

The same run in code (using \`catch_up\` from the last bite):

\`\`\`python
server = {s: {"seq": s, "text": t} for s, t in [(117, "hey"), (118, "how are you?"),
          (119, "hi"), (120, "free tonight?"), (121, "see you at 6")]}

def fetch_after(n):
    return [server[s] for s in sorted(server) if s > n]

local = {117: server[117], 118: server[118], 121: server[121]}
ordered, new_last = catch_up(local, 118, fetch_after)
print([m["seq"] for m in ordered], new_last)
\`\`\`

It prints \`[117, 118, 119, 120, 121] 121\`. (\`server\` pretends to be the message store; \`fetch_after\` returns every stored message with a seq after \`n\`; \`print\` shows the result.)

**Every message once, in order, nothing lost.** Three ideas did all the work:
1. The **store** was the source of truth, so 119 and 120 were waiting.
2. The **seq** gave the order and revealed the gap.
3. The **seq check** removed the duplicate 121. 🎉`,words:["print"],quiz:{q:"Bob holds seqs 40 to 45. Live pushes deliver 48, then 47. A fetch after 45 returns 46, 47, 48. What does his screen show?",options:["40 to 45, then 48, 47, 46","40 to 48 in order, each once","40 to 45, then 46, 47, 47, 48, 48"],answer:1,why:"The fetch adds 46; 47 and 48 are already present, so they're skipped. Sorting by seq shows 40 to 48 in order, each exactly once."}},{emoji:"👥",title:"Group chat",explain:{what:"Group chat stores each message once in the group's conversation, then fans it out to every member.",how:"Store once, ack the sender, then for each member forward to their chat server if online or send a push notification if offline. Huge channels let members pull from the log instead.",why:"Storing once keeps storage small, and choosing push for small groups and pull for huge channels is the same fan-out trade-off as a news feed."},body:`**Group chat** is one-to-many. Alice sends one message to a group of, say, 50 people.

Step by step:
1. Alice's server **stores the message once**, in the group's conversation, with the next seq. One copy, not 50. 💾
2. It acks Alice (one tick).
3. For **each member**, it looks them up in the registry:
   - online? forward to their chat server, which pushes it down their WebSocket;
   - offline? ask the notification service for a push notification.
4. Each member's phone acks delivery as usual.

Delivering one message to many recipients like this is called **fan-out**. 📣

\`\`\`text
             +--> member 1 (server 3)  push
[store once] +--> member 2 (server 7)  push
             +--> member 3 (offline)   notification
             +--> ... 47 more
\`\`\`

**Small groups** (up to a few hundred members): fan out at send time. 500 forwards per message is cheap.

**Huge broadcast channels** (100,000+ members): fanning out every message to every member gets expensive, and most aren't looking. Instead, members **read from the group's log** when they open it: fetch after their last seq, exactly like catching up. Only the few with the channel open get live pushes.

If this sounds familiar, it should: it's **the same push-versus-pull trade-off as a news feed**. Push (fan out on send) when the audience is small; pull (read on open) when it's enormous. 🔁`,words:["fan-out"],quiz:{q:"For a broadcast channel with 2 million members, what's the sensible approach?",options:["Push every message to all 2 million at send time","Store it once; members fetch from the channel's log when they open it","Send each member a separate copy to store"],answer:1,why:"Fanning out to millions per message is expensive and mostly wasted. Members read the log after their last seq when they open the channel, like a news feed's pull."}},{emoji:"🟢",title:"Presence: who's online",explain:{what:`Presence shows who's online, based on heartbeats: tiny "I'm still here" messages each phone sends regularly.`,how:"Phones send a heartbeat every 30 seconds; a user is marked offline if none arrives for about a minute. Status changes go only to contacts with that chat open.",why:"The grace period stops status flickering when a phone briefly drops a heartbeat, and limiting who's told avoids a flood of updates."},body:`**Presence** is the little "online" or "last seen 5 minutes ago" under a name. 🟢 How does the system know?

**Heartbeats.** Each phone sends a tiny *"I'm still here"* message, a **heartbeat**, every **30 seconds** to the presence service. 💓

The presence service's rule:
- heartbeat received recently → **online**;
- no heartbeat for about **a minute** → **offline**, "last seen" = time of the last heartbeat.

Why wait a whole minute, not 30 seconds? Because phones hiccup. Walking out of the house, a phone switches from Wi-Fi to mobile data and might miss one heartbeat. A **grace period** (extra time allowed before acting) stops the status **flickering** online-offline-online every time that happens.

| Time | Heartbeat? | Last heartbeat | Status |
|---|---|---|---|
| 12:00:00 | ✅ | 12:00:00 | online |
| 12:00:30 | ❌ (switching networks) | 12:00:00 | still online (grace) |
| 12:01:00 | ✅ | 12:01:00 | online, no flicker |
| 12:01:30 | ❌ (phone switched off) | 12:01:00 | online (grace) |
| 12:02:05 | ❌ | 12:01:00 | **offline**, last seen 12:01 |

**Who gets told?** Not everyone. Sending every status change to every contact would be a flood. Status changes go only to contacts who are **currently online and have that chat open**. Everyone else sees the up-to-date status next time they look.

Presence also chooses **availability over strict consistency**: a status a few seconds stale is fine.`,words:["heartbeat","grace period"],quiz:{q:"Why wait about a minute (not 30 seconds) before marking someone offline?",options:["So a single missed heartbeat, like switching from Wi-Fi to mobile data, doesn't make the status flicker","To save electricity","Because heartbeats are slow"],answer:0,why:"A grace period absorbs brief hiccups. Without it, users would flicker offline and back whenever their phone changed networks."}},{emoji:"🧯",title:"Bottlenecks, crashes and trade-offs",explain:{what:"How the design handles a chat server crash, growth and slow servers, plus the trade-offs it chose.",how:"Crashed servers' phones reconnect elsewhere, re-register and fetch after their last seq. Add chat servers horizontally, shard the store by conversation, and put a queue between servers.",why:"Because the store is the source of truth, crashes lose nothing; each scaling step is independent; and stating the consistency choices shows deliberate judgement."},body:`**A chat server crashes.** 💥 What happens to its 100,000 phones?
1. Their WebSockets drop.
2. Each phone reconnects through the load balancer to **another** chat server.
3. The new server re-registers them in the registry (\`bob -> server 12\`).
4. Each phone fetches after its last seq.

**Nothing is lost**, because the store is the source of truth. Any message that was mid-delivery is still in the store, and the catch-up fetch brings it. ✅

**Scale chat servers horizontally.** Need more connections? Add more chat servers behind the load balancer. Growing by adding more machines like this (rather than buying one bigger machine) is called scaling **horizontally**. The registry means senders don't care how many there are.

**Shard the message store by conversation id**, so each conversation lives on one shard (one slice of the data) and range reads stay on one machine.

**Server-to-server delivery through a queue.** A **queue** is a waiting line of messages to be delivered. If server 7 is slow, server 1 drops messages on server 7's queue and moves on, instead of waiting. One slow server doesn't block the others. 🚦

**The choices we made, said out loud:**

| Part | Choice | Why |
|---|---|---|
| presence, receipts | availability over strict consistency | a tick a second late is fine |
| order within a conversation | **strict** | everyone must see the same conversation |
| delivery | at-least-once + de-duplication | retries are inevitable; screens show each message once |
| store | persist before ack | anything acknowledged is never lost |`,words:["horizontally","shard","queue"],quiz:{q:"A chat server holding Bob's connection crashes. Why is no message lost?",options:["The crashed server saved messages in its memory","The registry keeps a copy of every message","Messages were persisted to the store before being acked, and Bob's phone re-fetches after its last seq on reconnect"],answer:2,why:"The store is the source of truth. Bob reconnects to another server, re-registers, and fetches everything after his last seq."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Designing with polling.** It's how most web apps work, so it feels natural. Fix: do the arithmetic (10 million requests a second for 23,000 messages: 99.8 percent wasted), then switch to WebSockets, with long polling as the fallback.
2. **Forgetting the registry.** With many chat servers, the sender's server must find the recipient's. Fix: draw it, and say what writes and removes entries.
3. **Acking before persisting.** A crash between the two loses a message the user was told was safe. Fix: persist first, then ack.
4. **Ordering by server timestamps.** Clocks drift. Fix: per-conversation sequence numbers.
5. **Ignoring duplicates from retries.** Retries are inevitable once acks can be lost. Fix: a client-generated id with a unique index, plus de-duplication by seq on the phone.
6. **Treating offline as a special system.** It isn't: the store already holds the message. Fix: the phone just fetches after its last seq.
7. **Storing messages without thinking about reads.** Scattering a conversation across machines makes history slow. Fix: partition by conversation id, sort by seq.`,quiz:{q:"A candidate orders messages by the server's timestamp. What's the problem?",options:["Timestamps take too much storage","Different servers' clocks drift, so messages can be shown in the wrong order","Timestamps can't be sorted"],answer:1,why:"Two servers' clocks can disagree by milliseconds or more, flipping the order of messages sent close together. A per-conversation seq gives one agreed order."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Say "WebSockets" in the first five minutes**, and explain why polling fails, **with numbers**. Then draw the **registry**.

Spend the deep dive on two things:
1. **The send flow**: persist → ack (one tick) → look up → forward → deliver → ack back (two ticks).
2. **Ordering and de-duplication**: per-conversation seq, client message id, fetch after last seq.

**Lines to say out loud:**
> *"Plain HTTP can't push, and polling 10 million phones every second is 10 million requests for about 23,000 messages, so I'll use WebSockets, with long polling as a fallback. Chat servers now hold long-lived connections, so I need a registry mapping each user to their server."*
> *"I persist before acking, so one tick means stored and the store is the source of truth."*
> *"Delivery is at-least-once with retries, but exactly-once on screen, because the server drops repeats by client id and the phone by seq."*

**Follow-ups to expect:**

| They ask | You answer |
|---|---|
| "One tick versus two ticks?" | one = the server stored it; two = the recipient's phone acknowledged it |
| "Bob was offline; how does he catch up?" | push notification; on reconnect, fetch after last seq; store partitioned by conversation, sorted by seq |
| "A chat server crashes?" | phones reconnect elsewhere, re-register, fetch after last seq; nothing lost |
| "How does group chat change things?" | store once, fan out per member; huge channels pull from the log |
| "Why not poll every 10 seconds?" | still a million mostly-empty requests a second, and messages up to 10 seconds late |`,quiz:{q:"An interviewer asks what two ticks mean in your design. Best answer?",options:[`"Bob's phone has acknowledged receiving the message, and that ack was recorded and relayed back to Alice."`,'"The server stored it twice."','"Bob has replied."'],answer:0,why:"One tick is the server's ack after persisting. Two ticks come from the recipient's device acknowledging delivery."}},{emoji:"🏁",title:"Recap: chat, start to finish",body:`You can now design a chat app:

- 📬 **HTTP can't push**, and polling wastes almost every request (10 million a second for ~23,000 messages). 📞 **WebSockets** keep one open connection per device so servers push instantly; **long polling** is the fallback.
- 🏨 Chat servers hold **long-lived connections**, so a **session registry** (in Redis) maps each user to their server.
- 💾 **Persist first, then ack.** ✓ one tick = the server **stored** it; ✓✓ two ticks = the recipient's **device acknowledged** it.
- 📴 **Offline?** The message waits in the store (the **source of truth**), a **push notification** goes out, and on reconnect the phone fetches everything **after its last seq**.
- 🔢 **Per-conversation sequence numbers** give one order (clocks drift); a gap reveals a missing message.
- 👯 A **client-generated message id** lets the server drop duplicate retries: **at-least-once** underneath, **exactly-once** on screen.
- 🗄️ Store messages **partitioned by conversation id, sorted by seq**, so "messages after N" is one cheap **range read**.
- 👥 **Group chat** is a fan-out choice, like a news feed; 🟢 **presence** is heartbeats with a grace period.

Next up: the **✅ Check** step. You'll explain three of these out loud. You've got this! 🎉`,quiz:{q:"Last one! Bob was offline for an hour. Which three ideas guarantee he gets every message once and in order?",options:["The store as source of truth, per-conversation seq numbers, and de-duplicating by seq on fetch","Polling, timestamps and a bigger phone","Long polling, presence and heartbeats"],answer:0,why:"The store kept every message, the seq gives the order and reveals gaps, and skipping seqs already held removes duplicates."}}],glossary:[{term:"client",meaning:"The chat app on someone's phone: the part that sends and shows messages."},{term:"server",meaning:"A program on a computer that receives messages and answers them."},{term:"data centre",meaning:"A building full of computers (servers), with power, cooling and fast connections."},{term:"request",meaning:"A message asking a server for something."},{term:"response",meaning:"The server's answer to a request."},{term:"HTTP",meaning:"The set of rules the normal web uses: the client sends a request and the server replies once."},{term:"polling",meaning:'Asking the server "anything new?" over and over on a timer.'},{term:"WebSocket",meaning:"A connection the client opens once and both sides keep open, so either side can send at any moment."},{term:"connection",meaning:"An open line of communication between two machines."},{term:"millisecond",meaning:"A thousandth of a second, written ms."},{term:"firewall",meaning:"A security barrier on a network that blocks certain kinds of traffic."},{term:"long polling",meaning:"The client asks, and the server holds the request open until there's news (or a time limit), then the client asks again."},{term:"chat server",meaning:"A server that holds many long-lived WebSocket connections and passes messages through them."},{term:"session registry",meaning:"A fast lookup recording which chat server each online user is connected to."},{term:"Redis",meaning:"A very fast program that keeps data in memory and can be shared by many servers."},{term:"memory",meaning:"A computer's fast working space, where data being used right now is kept."},{term:"load balancer",meaning:"A traffic cop that spreads new connections or requests across several servers."},{term:"requirements",meaning:"The agreed list of what the system must do and how well."},{term:"group chat",meaning:"A conversation with more than two people, where each message goes to every member."},{term:"receipts",meaning:"The ticks showing a message was sent, delivered and read."},{term:"presence",meaning:"Showing whether someone is online now, or when they were last seen."},{term:"push notification",meaning:"An alert sent through Apple's or Google's service that can wake a phone even when the app is closed."},{term:"object storage",meaning:"A cheap, durable service for storing big files like photos and videos."},{term:"end-to-end encryption",meaning:"Scrambling messages so only the sender and recipient can read them, not even the company running the service."},{term:"availability",meaning:"The system always answering, even if some information is slightly out of date."},{term:"consistency",meaning:"Everyone seeing exactly the latest data at every moment."},{term:"peak",meaning:"The busiest moment of the day, several times the average traffic."},{term:"byte",meaning:"A tiny unit of data, enough to store about one letter."},{term:"metadata",meaning:"Information about a piece of data, like a message's sender, time and status."},{term:"GB",meaning:"Gigabyte: about a billion bytes."},{term:"TB",meaning:"Terabyte: about a trillion bytes, or a thousand gigabytes."},{term:"sharding",meaning:"Splitting data across many machines, each holding one slice."},{term:"API",meaning:"The list of messages or requests a service accepts and what each returns, like a menu."},{term:"ack",meaning:'Short for acknowledgement: a short reply saying "I got it". Chat ticks are acks made visible.'},{term:"sequence number",meaning:"A counter per conversation (1, 2, 3...) stamped on each message so everyone agrees on the order. Often shortened to seq."},{term:"GET",meaning:"The type of HTTP request that fetches something without changing it."},{term:"database",meaning:"A program that stores data permanently and lets you look it up later."},{term:"wide-column store",meaning:"A type of database built to spread huge amounts of data across many machines, keeping related rows together and in order."},{term:"Cassandra",meaning:"A well-known wide-column store, often used for chat messages."},{term:"partition key",meaning:"The setting that decides which machine holds a row. Partitioning by conversation id keeps a conversation together."},{term:"sort key",meaning:"The setting that decides the order rows are kept in on their machine, such as by sequence number."},{term:"range read",meaning:'Reading a run of neighbouring rows in order, like "everything after seq 118". Very cheap.'},{term:"relational database",meaning:"A classic database of tables with rows and columns. Fine at small scale."},{term:"message store",meaning:"The database that holds every chat message permanently."},{term:"notification service",meaning:"The part of the system that asks Apple or Google to send push notifications to offline users."},{term:"presence service",meaning:"The part of the system that tracks who's online from their heartbeats."},{term:"clientMsgId",meaning:"An id the sender's phone makes up for each message and reuses on every retry, so repeats can be spotted."},{term:"persist",meaning:"Save permanently, so it survives a crash or power cut."},{term:"source of truth",meaning:"The one place whose contents are, by definition, correct and complete. Everything else can be rebuilt from it."},{term:"timestamp",meaning:"A recorded date and time stamped on something."},{term:"clock drift",meaning:"Computer clocks slowly running fast or slow, so different machines disagree about the time."},{term:"gap",meaning:"A missing number in a sequence, like seeing 117 then 119, which shows 118 is missing."},{term:"timeout",meaning:"The longest you'll wait for a reply before giving up."},{term:"retry",meaning:"Sending the same thing again after it seemed to fail."},{term:"unique index",meaning:"A database rule that refuses to store the same value (or pair of values) twice."},{term:"idempotent",meaning:"Doing it twice has the same effect as doing it once."},{term:"de-duplicate",meaning:"Spot repeated copies and keep only one."},{term:"at-least-once",meaning:"A delivery promise where every message arrives, but some may arrive more than once."},{term:"exactly-once",meaning:"Each message takes effect, or shows on screen, exactly one time."},{term:"Python",meaning:"A programming language (words and rules for instructing a computer) that reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back a result."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"dictionary",meaning:"A Python lookup table from keys to values, like {117: message}. Each key appears only once."},{term:"for loop",meaning:"Code that repeats the indented lines once for each item in a list."},{term:"if",meaning:'The Python word for "only do this when the condition is true".'},{term:"continue",meaning:"Inside a loop, skip the rest of this round and move on to the next item."},{term:"sorted",meaning:"A Python tool that returns items in order, smallest first."},{term:"max",meaning:"A Python tool that returns the biggest value: max([117, 121]) is 121."},{term:"return",meaning:"Inside a function, hands results back and stops the function."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"fan-out",meaning:"Delivering one message to many recipients."},{term:"heartbeat",meaning:`A tiny "I'm still here" message a device sends regularly.`},{term:"grace period",meaning:"Extra time allowed before acting, so brief hiccups don't trigger a change."},{term:"horizontally",meaning:"Scaling horizontally means growing by adding more machines rather than buying one bigger machine."},{term:"shard",meaning:"One slice of data when it's split across machines."},{term:"queue",meaning:"A waiting line of messages or tasks, handled in order."}]};export{e as default};
