const e={id:"sd-example-file-storage",unitId:"design-worked-examples",order:5,title:"Worked example: file storage and sync (Dropbox-like)",summary:"A Dropbox-like service lets users upload files from one device and see them on all their others. This lesson walks the full interview: separating small, strictly consistent metadata from huge file contents, uploading directly to object storage with presigned URLs, splitting files into chunks for resumable uploads, de-duplication and delta sync, keeping devices in step with a change cursor, and handling two devices editing the same file offline. Each idea is traced by hand with numbers.",keyPoints:["Separate metadata (names, versions, chunk lists: small, relational, strongly consistent) from content (large, immutable, in object storage).","File bytes never pass through application servers: the block service hands out presigned URLs scoped to one object and a short time window, the client uploads directly, then commits the version to the metadata service.","Fixed 4 MB chunks give resumable uploads (re-send only missing chunks), de-duplication (identical chunks stored once by content hash) and delta sync (upload only changed chunks).","Each file version's metadata holds its ordered list of chunk hashes; commit only after all chunks are stored, so no version ever points at missing data.",'Devices sync with a per-user change cursor: a notification says "something changed", the device asks for changes since its cursor.',"Last-writer-wins silently discards work; reject commits based on a stale version and save a conflicted copy so the user resolves it."],body:"",resources:[{title:"Hello Interview: Design Dropbox",url:"https://www.hellointerview.com/learn/system-design/problem-breakdowns/dropbox",type:"article",free:!0},{title:"System Design Primer: Object store and other storage patterns",url:"https://github.com/donnemartin/system-design-primer#database",type:"article",free:!0},{title:"ByteByteGo: System Design 101 (GitHub)",url:"https://github.com/ByteByteGoHq/system-design-101",type:"article",free:!0}],video:{youtubeId:"Qi3Kzq_rlKQ",title:"Design Dropbox/Google Drive | Systems Design Questions 3.0 With Ex-Google SWE",channel:"Jordan has no life"},check:[{q:"Why should file bytes never pass through your application servers, and what mechanism lets the client upload directly to object storage safely?",rubric:["Streaming large files through app servers wastes bandwidth and makes them the bottleneck","The block service issues presigned URLs scoped to a specific object and time window","The client uploads straight to object storage and then commits the version to the metadata service","Metadata stays small and relational while content lives in cheap durable object storage"]},{q:"Explain three distinct benefits of splitting files into fixed 4 MB chunks, using a 10 GB upload that drops at 90 percent as your example.",rubric:["Resumable uploads: only the missing chunks are re-sent, not the whole file","De-duplication: identical chunks are stored once, keyed by content hash","Delta sync: editing a document re-uploads only the changed chunks","The metadata holds the ordered chunk list for each file version"]},{q:"Two devices edit the same file while offline and both sync. Why is last-writer-wins a bad default here and what would you do instead?",rubric:["Last-writer-wins silently discards one user's work","Keep both versions, create a conflict copy, and let the user resolve it","Version history in the metadata makes this possible","Metadata needs strong consistency so you never see a file that does not exist, while content can be eventually consistent"]}],bites:[{emoji:"🗄️",title:"A storage unit with three keys",body:`You keep your important papers in a storage unit across town. You have three keys: one at home, one at work, one in your bag. 🔑🔑🔑

Every time you change a document at home, you want the copy at work to change too, **without driving the whole filing cabinet back and forth**. You'd want:
- a **catalogue** saying what's in the unit and which version of each document is current, and
- to carry only the **pages that actually changed**.

That's a file **sync** service like Dropbox or Google Drive. (To **sync** is to keep copies in several places matching each other.) You drop a file into a folder on your laptop and, moments later, it appears on your phone. ✨

Behind that simple experience sit genuinely hard problems:
- files can be **gigabytes** long, and uploads fail halfway 📉;
- editing one page of a big document shouldn't re-upload the whole thing;
- the same photo stored by a million users shouldn't be paid for a million times;
- and two devices editing the same file while offline must **not** silently destroy someone's work.

**In this lesson you'll learn to:**
- explain why the catalogue and the contents live in **different** stores,
- send file bytes straight to storage, safely, without passing through your own servers,
- split files into chunks and explain the **three** things that buys you,
- keep every device in step,
- and handle two conflicting edits honestly.`,words:["sync"],quiz:{q:'In the storage-unit story, what does the "catalogue" stand for?',options:["The papers themselves","The information about what's stored and which version is current","The keys"],answer:1,why:"The catalogue describes the contents (names, versions) without being the contents. In a file service that's the metadata, and it's stored separately from the files."}},{emoji:"🛒",title:"The cast: clients, servers, databases",explain:{what:"The basic pieces: a client app sends requests to servers through an API; a database stores structured records permanently.",how:'The app sends a request ("upload", "list my files"), a server handles it and keeps records in a database, and replies with a response.',why:"A file service has two jobs, record-keeping and storing bytes, and recognising that they need different tools is the key to the whole design."},body:`A few words first, using a shop. 🛒

- The **client** is the app on your laptop or phone. The customer.
- A **server** is a program running on a remote computer that receives messages and answers them. The shop.
- A **request** is a message asking for something ("upload this file"); a **response** is the answer. The order and the goods.
- An **API** is the list of requests a service accepts and what each returns. The menu.
- A **database** is a program that stores structured data (neat records with named fields) permanently and lets you look it up. The shop's record book.

A file sync service has two very different jobs:
1. **Keep track** of what files exist, where, and which version is current. That's record-keeping: small, neat, constantly changing.
2. **Store the actual bytes** of every file. That's warehousing: huge, bulky, and (as we'll see) never changing once written.

\`\`\`text
"report.docx, version 7, 12 MB, in /Work"      <- record-keeping (tiny)
[12,000,000 bytes of the actual document]      <- warehousing (huge)
\`\`\`

The core idea of this whole design is that these two jobs need **completely different tools**. Mixing them up is the number-one beginner mistake. Let's see why. 👉`,words:["client","server","request","response","API","database"],quiz:{q:'Which of these is "record-keeping" rather than "warehousing"?',options:["The fact that report.docx is at version 7 in the Work folder","The 12 MB of a document's bytes","A video's pixels"],answer:0,why:"Names, folders and version numbers describe files; they're tiny records. The bytes themselves are the bulky warehouse contents."}},{emoji:"🗂️",title:"The core insight: metadata versus content",explain:{what:"Metadata is small, frequently changing information about files; content is the files' huge, unchanging bytes. They're stored separately.",how:"Metadata goes in a relational database (with transactions and folder listings); content goes in object storage; the database keeps references to the content.",why:"Each store is good at one job: databases at small, correct, changing records; object storage at cheap, durable, enormous blobs. Mixing them makes both bad."},body:`**Metadata** is data *about* a file rather than its contents: name, folder, size, owner, version number, and the list of pieces it's made of. The catalogue card, not the document. 🗂️ **Content** is the file's actual bytes.

| | Metadata | Content |
|---|---|---|
| example | "report.docx, v7, 12 MB, chunks [h1, h2, h3]" | the 12 MB of bytes |
| size per file | a few hundred bytes | kilobytes to gigabytes |
| changes | often (rename, move, new version) | **never**: each version's bytes are fixed |
| needs | correctness, all-or-nothing updates, quick "list this folder" | cheap, safe, enormous capacity |
| store | **relational database**, split by user | **object storage** |

New words:
- A **relational database** stores data in tables of rows and columns, and supports **transactions**: groups of changes that all succeed or all fail together.
- **Object storage** is a service for storing large blobs of bytes under names (keys), cheaply and very **durably**. **Amazon S3** is the best known. The warehouse itself. 🏭
- **Durability** is the guarantee that saved data is never lost, usually by keeping several copies in different places.
- **Immutable** means never changed once written. Each version's content is immutable: editing creates a **new** version.

Why not one store for everything?
- Gigabytes in a relational database make it slow, huge to back up and expensive. 🐘
- A folder listing in object storage makes simple questions ("what's in /Work?") painful.

So each goes where it fits, and the database holds only **references** (small notes saying "the bytes are over there, under this name") to content in object storage.`,words:["metadata","content","relational database","transaction","object storage","Amazon S3","durability","immutable","reference"],quiz:{q:"Where should the 12 MB of a document's bytes live?",options:["In the relational database, next to its name","In object storage, with the database holding a reference to it","In the app's memory only"],answer:1,why:"Bulky, unchanging bytes belong in cheap, durable object storage. The database keeps a small reference so it knows where to find them."}},{emoji:"⚖️",title:"Strong for metadata, eventual for content",explain:{what:"Metadata needs strong consistency (everyone sees the latest); content can be eventually consistent (copies may lag briefly).",how:"Metadata changes go through database transactions. Content is uploaded first and copied between regions in the background; a version is only recorded in metadata once its bytes are confirmed stored.",why:"Seeing files that don't exist, or old versions after new ones, would break trust. Content never changes and only appears after it's stored, so relaxed copying is safe and cheap."},body:`The two kinds of data also need different **consistency**: how up to date every reader's view is guaranteed to be.

**Metadata must be strongly consistent.** **Strong consistency** means every reader always sees the latest committed change. Why? Imagine the alternative:
- your phone shows \`report.docx\` in a folder, you tap it, and it **doesn't exist**; 😵
- or you see version 7 after version 8 has already been saved, and edit the old one.

Either would make the product feel broken. So metadata changes go through the database's transactions, and everyone reads the latest.

**Content can be eventually consistent.** **Eventual consistency** means copies may briefly lag but catch up soon. Object storage might copy your file's bytes to another **region** (a group of data centres, buildings full of servers, in another part of the world) a few seconds later. That's safe because:
1. each version's bytes **never change**, so a copy can't be "out of date", only "not there yet";
2. a version only becomes **visible** in the metadata **after** its bytes are confirmed stored.

\`\`\`text
Order of events for a new version:
  1. upload all bytes to object storage   (eventually copied elsewhere: fine)
  2. confirm every piece is stored
  3. THEN record "version 8 exists" in metadata   (strongly consistent)
\`\`\`

So the strict, careful part is small (metadata), and the huge part (content) can use cheap, relaxed storage. The rule "bytes first, then record" means nobody is ever told about a version that can't be downloaded. 🔒`,words:["consistency","strong consistency","eventual consistency","region","data centre","version"],quiz:{q:"Why is it safe for file content to be eventually consistent?",options:["Because content is never read","Because object storage is always instant","Because a version's bytes never change, and the version only appears in metadata after its bytes are stored"],answer:2,why:"Unchanging bytes can't be stale, only missing, and the metadata never mentions a version until its bytes are confirmed. So lagging copies can't mislead anyone."}},{emoji:"🗣️",title:"Step 1: clarify the requirements",explain:{what:"The agreed needs: upload and download up to 10 GB, sync across devices, sharing, version history, offline edits; never lose data, strongly consistent metadata, near-instant sync.",how:"Ask about offline edits and simultaneous edits, then list functional and non-functional requirements.",why:"The answers make durability the top priority, show conflicts must be handled, and reveal that moving bytes (bandwidth) is the main load."},body:`The interview starts by agreeing what we're building: the **requirements**.

**Functional** (what it does):
- upload and download files up to **10 GB** (gigabytes: about ten billion bytes);
- sync a folder across a user's devices;
- share files and folders with other people;
- keep **version history** (old versions you can go back to).

Two questions worth asking out loud:
- *"Are offline edits allowed?"* Yes: people edit on planes. ✈️
- *"What if two devices edit the same file?"* Surface a **conflict**, never lose work.

**Non-functional** (how well):
- **never lose a file**: durability is paramount 🏆;
- metadata **strongly consistent**;
- uploads are limited more by **bandwidth** (how many bytes per second a connection can carry, like the width of a pipe) than by **latency** (how long one small request takes);
- sync should feel near-instant when online.

That bandwidth point is a clue. In most designs the worry is "how fast does each request answer?" Here the worry is "how do we move **enormous** amounts of bytes without choking?" That will shape where the bytes travel, as you'll see in step 6.`,words:["requirements","GB","byte","version history","conflict","bandwidth","latency"],quiz:{q:"For a file sync service, which usually limits uploads more?",options:["Bandwidth: how many bytes per second can flow","Latency of tiny requests","The number of folders"],answer:0,why:"Files are big, so moving bytes is the heavy part. That's why the design focuses on where those bytes travel."}},{emoji:"🧮",title:"Step 2: estimate",explain:{what:"Rough numbers: 100 PB of content, 20 TB of uploads a day (about 230 files per second), about 5.6 gigabits per second of uploads at peak, and 10 TB of metadata.",how:"Multiply users by average sizes and counts; divide daily totals by 86,400 seconds; multiply by 3 for peak and by 8 to turn bytes into bits.",why:"100 PB demands object storage; hundreds of MB per second at peak shows bytes must not flow through our own servers; 10 TB of metadata means splitting the database by user."},body:`Numbers first. A day has 86,400 seconds. Sizes go up in thousands: **MB** (megabyte, a million bytes), GB (a thousand MB), **TB** (terabyte, a thousand GB), **PB** (petabyte, a thousand TB).

**Total content:**

| Step | Sum | Result |
|---|---|---|
| all users' files | 100 million users × 1 GB average | 100,000,000 GB = **100 PB** 🤯 |

Only object storage handles that sensibly.

**Uploads:**

| Step | Sum | Result |
|---|---|---|
| per day | 10 million users × 2 files × 1 MB | 20,000,000 MB = **20 TB a day** |
| files per second | 20,000,000 ÷ 86,400 | about **230 uploads per second** |

**Upload bandwidth:**

| Step | Sum | Result |
|---|---|---|
| average | 20 TB ÷ 86,400 s | about 230 MB per second |
| at **peak** (busiest time, about 3 ×) | 230 × 3 | about **700 MB per second** |
| in bits | 700 MB × 8 | about 5,600 megabits = **5.6 gigabits per second** |

(Network speeds are counted in **bits**; a byte is 8 bits. A gigabit is a billion bits.) Downloads are usually larger still.

**Metadata:**

| Step | Sum | Result |
|---|---|---|
| file records | 100 million users × 200 files | 20 billion |
| size | 20 billion × 500 bytes | **10 TB** |

10 TB is large for one database, but fine when **sharded** (split across many machines) **by user id**, so each user's files live on one machine. ✅`,words:["MB","TB","PB","peak","bit","gigabit","sharded"],quiz:{q:"A 2 GB video is split into 4 MB pieces. How many pieces?",options:["50","500","5,000"],answer:1,why:"2 GB = 2,000 MB. 2,000 ÷ 4 = 500 pieces. (We'll use these pieces, called chunks, a lot soon.)"}},{emoji:"📜",title:"Step 3: the API",explain:{what:"Four API calls: upload-intent (which pieces are missing?), commit (record the new version), changes (what's new since my bookmark?), download (links for each piece).",how:"The client sends piece fingerprints, uploads only the missing pieces via links, then commits with the version it started from; the server answers with the new version or 409 Conflict.",why:"None of the calls carries file bytes through our servers, and commit with a base version is what lets the system detect conflicting edits."},body:`Four calls. Each request has a type: **POST** sends or creates something; **GET** fetches something.

\`\`\`text
POST /files/upload-intent   {path, size, chunkHashes[]}  -> {missingChunks: [{hash, presignedPutUrl}]}
POST /files/commit          {path, baseVersion, chunkHashes[]} -> {version}  or 409 Conflict
GET  /changes?cursor=N                                -> {changes[], newCursor}
GET  /files/{id}/download                              -> {chunks: [{hash, presignedGetUrl}]}
\`\`\`

What each does (the new words get full bites later):
1. **upload-intent**: "I want to upload this file; here are fingerprints of its pieces." The server replies with which pieces it's **missing**, plus a special one-time upload link for each.
2. **commit**: "All the pieces are uploaded; record this as the new version." To **commit** means to make a change official and permanent. \`baseVersion\` says which version the edit started from. The reply is the new version number, **or 409 Conflict** if someone else saved a newer version first. (409 is an **HTTP status code**: a number in every web response saying what happened.)
3. **changes**: "What's changed since my bookmark N?" Returns the changes and a new bookmark.
4. **download**: returns one-time download links for each piece.

Notice what's **missing**: no call ever carries the file's actual bytes to our servers. The bytes go somewhere else entirely. That's the next big idea. 🚀`,words:["POST","GET","commit","HTTP status code"],quiz:{q:"What does `409 Conflict` from the commit call mean?",options:["Someone saved a newer version after the one this edit started from","The upload failed","The file is too big"],answer:0,why:"The commit says which version it was based on. If the latest version is newer, two edits clashed, and the server reports a conflict instead of overwriting."}},{emoji:"🧱",title:"Step 4: the data model",explain:{what:"The metadata tables: files, versions (each with its ordered list of chunk fingerprints), chunks, changes (numbered per user) and shares.",how:"Each version row lists the fingerprints of its pieces in order; the pieces themselves sit in object storage under those fingerprints. The changes table numbers every change per user.",why:"Keeping only small facts and references in the database keeps it fast, and the ordered fingerprint list is all you need to rebuild any version."},body:`Here's what the metadata database stores. Each line is a **table** (a grid like a spreadsheet: one row per item, one column per piece of information).

\`\`\`text
files     (file_id, owner_id, path, latest_version, deleted)          sharded by owner_id
versions  (file_id, version, chunk_hashes[ordered], size, device, created_at)
chunks    (hash, size, stored)        -> object storage key = the hash
changes   (owner_id, cursor, file_id, version)    one row per change, cursor increases per user
shares    (file_id, grantee_id, permission)
\`\`\`

Table by table:
- **files**: one row per file: who owns it, where it lives (\`path\`, like \`/Work/report.docx\`), its newest version, and whether it's deleted. Sharded by owner, so all of a user's files sit together.
- **versions**: one row per saved version. The key column is \`chunk_hashes\`: the **ordered list of the fingerprints of the file's pieces**. That list *is* the version: download those pieces in that order and you have the file. 🧩
- **chunks**: one row per stored piece, named by its fingerprint. In object storage, the piece is saved under that same name.
- **changes**: one row per change a user makes, numbered 101, 102, 103... per user. Devices use this to catch up.
- **shares**: who else can see a file, and whether they can edit.

Notice: no column holds the file's bytes. The database holds **small facts and references**; object storage holds the bytes. Exactly the split from the core insight. ✅`,words:["table"],quiz:{q:"How does the system rebuild version 7 of a file?",options:["It reads the bytes from the versions table","It downloads the pieces listed in version 7's chunk_hashes, in order, and joins them","It asks the user to re-upload"],answer:1,why:"Each version stores the ordered list of its pieces' fingerprints. Download those pieces from object storage in that order and you have the file."}},{emoji:"🗺️",title:"Step 5: the high-level design",explain:{what:"The high-level design: a metadata service and database for the catalogue, a block service that issues upload and download links, object storage for bytes, a notification service, and a CDN.",how:"The app asks the services which pieces to upload, sends the bytes directly to object storage, commits the version to the metadata service, and other devices get nudged.",why:"Our servers only handle small messages, while the heavy byte traffic goes straight to storage built for it."},body:`\`\`\`text
                     +--> [Metadata service] --> [Metadata DB (sharded, replicas)]
                     |            |
[Desktop app] --> [LB]            +--(change event)--> [Notification service] ==long poll/WebSocket==> [Other devices]
      |              |
      |              +--> [Block service] --(signs)--> presigned URLs
      |
      +====== chunks uploaded/downloaded DIRECTLY ======> [Object storage] --> [CDN for popular downloads]
\`\`\`

The boxes:
- **LB** is a **load balancer**: a traffic cop handing each request to one of several identical servers.
- The **metadata service** handles everything about the catalogue: listing folders, committing versions, recording changes.
- The **block service** checks permissions and hands out one-time upload and download links (presigned URLs, next bites).
- The **notification service** nudges a user's other devices when something changes, over a connection each device keeps open.
- **Object storage** holds the bytes.
- A **CDN** (content delivery network) is a set of servers around the world holding copies of popular files close to users, for fast downloads.

**Notice the thick line** (\`=====\`): file bytes travel **directly** between the app and object storage. Our own servers only ever handle **small messages**: fingerprints, version numbers, links. 📨

Step by step, uploading a file:
1. App → metadata/block service: "here are my chunk fingerprints" (upload-intent).
2. Block service → app: "I'm missing these; here's a one-time link for each."
3. App → object storage: uploads the missing pieces **directly**.
4. App → metadata service: "commit version 8".
5. Metadata service → notification service → other devices: "something changed".`,words:["load balancer","metadata service","block service","notification service","CDN"],quiz:{q:"In this design, which path do a file's bytes take on upload?",options:["App → load balancer → metadata service → object storage","App → notification service → other devices","App → object storage directly"],answer:2,why:"Bytes go straight from the app to object storage using a one-time link. Our services only see small messages like fingerprints and version numbers."}},{emoji:"🚧",title:"Why bytes never pass through your servers",explain:{what:"File bytes should go straight from the app to object storage, never through our own application servers.",how:"Our servers only exchange small messages with the app; the bytes themselves are uploaded and downloaded directly between the app and object storage.",why:"Streaming hundreds of MB per second through our servers wastes their bandwidth on copying and makes them the bottleneck; object storage is built for that load."},body:`The obvious first design: the app uploads the file to **our** server, and our server passes it on to storage.

\`\`\`text
[app] ==bytes==> [our app server] ==bytes==> [object storage]     (the obvious way ❌)
[app] ==bytes===================================> [object storage]  (the better way ✅)
\`\`\`

Why is the obvious way bad? Use the estimate: at peak, about **700 MB per second** of uploads.
- Every one of those bytes would flow **through** our **application servers** (the servers running our own code). They'd spend their time **copying bytes** instead of running logic. 📦📦📦
- They'd need enormous network capacity: about 5.6 gigabits per second in, and the same out again to storage. Twice the traffic for zero benefit.
- They'd become the **bottleneck**: the narrowest point, like the neck of a bottle, that limits how fast everything flows. 🍾
- A 10 GB upload would tie up one server connection for many minutes.

**Object storage** is built precisely to absorb that kind of traffic, by the world's biggest companies. Our servers are not.

| | Bytes through our servers | Bytes direct to storage |
|---|---|---|
| our servers handle | 700 MB per second of copying | small messages only |
| bottleneck | our servers | none we run |
| cost | pay for bandwidth twice | once |

**But there's a problem.** Object storage can't know who's allowed to write what. If anyone could upload anything to our storage, it'd be chaos. 😬 So how do we let the app upload directly **without** opening the doors to everyone? That's the presigned URL.`,words:["application server","bottleneck"],quiz:{q:"What's the main problem with streaming uploads through your app servers?",options:["Files get corrupted","The servers waste bandwidth copying bytes and become the bottleneck","Object storage refuses them"],answer:1,why:"Hundreds of MB per second would pass through, twice. The servers would spend their capacity copying bytes, limiting the whole system."}},{emoji:"🎟️",title:"Presigned URLs: a one-time valet ticket",explain:{what:"A presigned URL is a link signed by our server that allows one action (upload or download) on one specific object for a short time.",how:"The block service checks permissions, then creates a link containing the object name, the action, an expiry and a signature made with a shared secret. The app uploads directly, then commits.",why:"It lets bytes skip our servers while we still control who writes what and for how long; tampering breaks the signature and the link expires."},body:`A **URL** is a web address, like \`https://storage.example.com/chunks/63c1dd95\`. A **presigned URL** is a URL with permission baked into it: a link, **signed** by our server, that lets whoever holds it upload or download **one specific object** for a **limited time**. A one-time valet ticket for one parking space. 🎟️🚗

What's inside the link:

| Part | Example | Why |
|---|---|---|
| exact object name | the chunk's fingerprint, 63c1dd95... | can only write **that one** object |
| allowed action | upload (PUT) | can't delete or list |
| expiry | in 15 minutes | useless afterwards |
| **signature** | a long code | proves our server created this link |

The **signature** is a code computed from all the other parts plus a **secret** that only our block service and the storage provider know. Change anything in the link (the name, the expiry) and the signature no longer matches, so storage rejects it. 🔐

Step by step:
1. The app tells the block service what it wants to upload.
2. The block service checks: is this user allowed? Is there room in their plan?
3. It creates a presigned URL for each missing piece, valid for 15 minutes.
4. The app uploads each piece **straight to object storage** using those links.
5. When **every** piece is confirmed stored, the app **commits** the new version to the metadata service.

So the block service still controls **who** can write **what** and **for how long**; it just doesn't carry the bytes. This scoping to one object and a short **time window** (a limited stretch of time) is what makes the shortcut safe. ✅`,words:["URL","presigned URL","signature","secret","time window"],quiz:{q:"Someone copies a presigned upload URL and tries to change the object name in it. What happens?",options:["The signature no longer matches, so storage rejects it","They can upload anything they like","The link becomes permanent"],answer:0,why:"The signature covers every part of the link. Changing the name (or expiry) breaks it, so the link only ever works for its one object, briefly."}},{emoji:"🧩",title:"Chunks and fingerprints",explain:{what:"A chunk is a fixed-size piece of a file (here 4 MB); a hash is a fingerprint computed from its bytes, such as SHA-256.",how:"Split the file into 4 MB chunks, compute each chunk's SHA-256 hash, store each chunk in object storage under its hash, and describe a version as its ordered list of hashes.",why:"Identical bytes always give identical hashes, so chunks can be recognised and compared instantly. That enables resumable uploads, de-duplication and delta sync."},body:`Now the clever part. Split every file into fixed-size pieces called **chunks**, here **4 MB** each. 🧩

\`\`\`text
report.docx (12 MB):  [ chunk 1: 4 MB ][ chunk 2: 4 MB ][ chunk 3: 4 MB ]
holiday.mp4 (10 MB):  [ chunk 1: 4 MB ][ chunk 2: 4 MB ][ chunk 3: 2 MB ]   <- last one shorter
\`\`\`

Then give each chunk a fingerprint called a **hash**: a short code computed from its bytes. A hash has two magic properties:
- **identical bytes always give the identical hash**, on any computer, any day;
- **different bytes practically never give the same hash.**

The hash recipe we'll use is **SHA-256**. Its output is a 64-character code like \`63c1dd951ffedf6f...\`. Like a fingerprint for data: tiny, but it identifies the bytes. 🔍

Why bother? Because now we can **name each chunk by its hash** and store it in object storage under that name. And a file version becomes simply an **ordered list of hashes**:

\`\`\`text
report.docx v7 = [63c1dd95..., 4a8d8134..., 90b4853e...]
\`\`\`

That one trick unlocks **three** separate benefits, each coming up in its own bite:
1. **Resumable uploads**: a dropped upload restarts from the missing chunks, not from zero.
2. **De-duplication**: identical chunks are stored once.
3. **Delta sync**: editing a file re-uploads only the changed chunks.

To compare whether two chunks are the same, compare 64 characters instead of 4 million bytes. ⚡`,words:["chunk","hash","SHA-256"],quiz:{q:"Two users upload chunks with exactly the same bytes. What do their SHA-256 hashes look like?",options:["Different, because they're different users","Random each time","Identical, because the bytes are identical"],answer:2,why:"A hash depends only on the bytes. Same bytes, same hash, which is how the system spots that it already has a chunk."}},{emoji:"🐍",title:"Chunking in code",explain:{what:"Two Python functions: chunk_hashes splits a file into chunks and fingerprints each; chunks_to_upload picks only the hashes the server doesn't already have.",how:"Loop over chunk start points with range, slice out each chunk, hash it with SHA-256 and collect the hashes in order. Then keep only hashes missing on the server and not already listed.",why:"These few lines are the engine behind resumable uploads, de-duplication and delta sync: the client only ever sends chunks the server lacks."},body:"Here it is in **Python** (a programming language that reads almost like English).\n\n```python\nimport hashlib\n\nCHUNK = 4 * 1024 * 1024   # 4 MB\n\ndef chunk_hashes(data, size=CHUNK):\n    hashes = []\n    for start in range(0, len(data), size):\n        piece = data[start:start + size]\n        hashes.append(hashlib.sha256(piece).hexdigest())\n    return hashes\n\ndef chunks_to_upload(hashes, server_has):\n    needed = []\n    for h in hashes:\n        if h not in server_has and h not in needed:\n            needed.append(h)\n    return needed\n```\n\nLine by line:\n- `import hashlib` loads Python's toolbox of hash recipes, including SHA-256.\n- `CHUNK = 4 * 1024 * 1024` makes a **variable** (a named box holding a value): 4 MB written as 4 × 1024 × 1024 bytes. `*` means multiply; `#` starts a **comment**, a note for humans.\n- `def chunk_hashes(data, size=CHUNK):` starts a **function** (`def` = define a named, reusable recipe). It takes the file's bytes and a chunk size, 4 MB unless told otherwise.\n- `hashes = []` starts an empty **list** (an ordered collection).\n- `for start in range(0, len(data), size):` is a **for loop**. `len(data)` is the file's length; `range(0, len(data), size)` counts 0, 4 MB, 8 MB... up to the end: the starting point of each chunk.\n- `data[start:start + size]` is a **slice**: it cuts out the bytes from `start` up to (not including) `start + size`. The last slice may be shorter.\n- `hashlib.sha256(piece).hexdigest()` fingerprints the chunk as a 64-character **string** (text). `.append(...)` adds it to the end of the list.\n- `return hashes` hands back the ordered list: a full description of the file.\n- `chunks_to_upload` walks through those hashes and keeps one only `if` the server **lacks** it (`not in server_has`) **and** we haven't listed it already (the same chunk can appear twice in one file). It returns the list of chunks to actually send.",words:["Python","import","variable","comment","function","def","list","for loop","len","range","slice","string","append","return","if"],quiz:{q:"A 10 MB file is chunked with `size` = 4 MB. What start points does `range(0, len(data), size)` give?",options:["0, 4 MB, 8 MB","0, 10 MB","4 MB, 8 MB, 12 MB"],answer:0,why:"range counts from 0 in steps of 4 MB while below 10 MB: 0, 4 MB, 8 MB. The last chunk (8 to 10 MB) is only 2 MB long."}},{emoji:"🧭",title:"Trace: AAAABBBBAAAACCCC",explain:{what:"A hand trace of chunking a 16-byte file into 4-byte chunks and choosing which to upload.",how:"Hash each chunk; skip chunk 2 because the server has it and chunk 3 because it repeats chunk 1; upload only chunks 1 and 4. The version stores all four hashes in order.",why:"It shows de-duplication working twice (against the server and within the file) and that the ordered hash list is enough to rebuild the file."},body:`Let's shrink the chunk size to **4 bytes** so we can see everything. The file is the 16 bytes \`AAAABBBBAAAACCCC\`. The server already has the chunk \`BBBB\` (from someone else's file).

\`\`\`python
data = b"AAAABBBBAAAACCCC"
hashes = chunk_hashes(data, size=4)
print([h[:8] for h in hashes])
server_has = {hashlib.sha256(b"BBBB").hexdigest()}
print([h[:8] for h in chunks_to_upload(hashes, server_has)])
\`\`\`

(The \`b\` in \`b"AAAA..."\` marks raw **bytes** rather than text. \`h[:8]\` keeps just the first 8 characters of each hash so they fit on screen. The curly brackets \`{...}\` make a **set**: a collection for quick "is it in here?" checks. \`print\` shows the result.)

| Chunk | Bytes | Hash (first 8 chars) | Server has it? | Already listed? | Upload? |
|---|---|---|---|---|---|
| 1 | AAAA | 63c1dd95 | no | no | **yes** |
| 2 | BBBB | 4a8d8134 | **yes** | | no |
| 3 | AAAA | 63c1dd95 | no | **yes** (chunk 1) | no |
| 4 | CCCC | 90b4853e | no | no | **yes** |

It prints:

\`\`\`text
['63c1dd95', '4a8d8134', '63c1dd95', '90b4853e']
['63c1dd95', '90b4853e']
\`\`\`

**Four chunks, but only two uploads.** 🎉 Notice chunks 1 and 3: same bytes, same hash, so the second is free.

The committed version stores the ordered list **[63c1dd95, 4a8d8134, 63c1dd95, 90b4853e]**. To rebuild the file anywhere: download those chunks (just three distinct ones) and join them in that order: \`AAAA\` + \`BBBB\` + \`AAAA\` + \`CCCC\`. ✅`,words:["set","print"],quiz:{q:"If the server ALSO already had `CCCC`, how many chunks would be uploaded?",options:["0","1","4"],answer:1,why:"BBBB and CCCC are on the server, and the second AAAA repeats the first. Only the first AAAA needs uploading: one chunk."}},{emoji:"⏯️",title:"Benefit 1: resumable uploads",explain:{what:"A resumable upload carries on from where it stopped: after a failure, only the missing chunks are sent again.",how:"On reconnect the app sends the full hash list; the server replies with the chunks it lacks; the app uploads only those, then commits.",why:"A 10 GB upload that fails at 90 percent re-sends 1 GB instead of 10 GB, and committing only at the end means half-finished uploads are never visible."},body:`You're uploading a **10 GB** video. At **90 percent**, the Wi-Fi drops. 📉 How much must be re-sent?

**Without chunks:** the upload was one giant stream. It failed, so start again: **all 10 GB**. On a flaky connection you might never finish. 😩

**With 4 MB chunks:**

| Step | Sum | Result |
|---|---|---|
| chunks in the file | 10 GB = 10,000 MB; 10,000 ÷ 4 | **2,500 chunks** |
| stored before the drop | 90 percent of 2,500 | 2,250 chunks, safely in object storage |
| still missing | 2,500 − 2,250 | 250 chunks |
| re-sent | 250 × 4 MB | **1,000 MB = 1 GB** ✅ |

Step by step on reconnect:
1. The app sends upload-intent again with all 2,500 hashes.
2. The server checks which it already has: 2,250 of them.
3. It replies: "missing these 250", with fresh presigned URLs.
4. The app uploads just those 250 chunks.
5. All 2,500 stored? **Commit** the version.

That's a **resumable upload**: one that can carry on from where it stopped instead of starting over. 1 GB instead of 10 GB.

And because we commit only **after** every chunk is stored, a half-finished upload is never visible to other devices. Nobody is ever told about a version that's missing pieces.`,words:["resumable upload"],quiz:{q:"A 2 GB upload with 4 MB chunks fails at 75 percent. How much must be re-sent?",options:["2 GB","500 MB","1.5 GB"],answer:1,why:"2,000 MB ÷ 4 = 500 chunks; 75 percent (375) are stored; 125 remain × 4 MB = 500 MB."}},{emoji:"♻️",title:"Benefit 2: de-duplication",explain:{what:"De-duplication means storing identical data only once; with chunks named by hash, identical chunks are automatically stored once.",how:"Before uploading, the app sends its chunk hashes; any the server already has are skipped, and the new version simply references the existing chunks.",why:"Duplicates (the same file in several places or saved by many users) cost nothing extra, which saves huge amounts of storage and upload time at petabyte scale."},body:`**De-duplication** means storing identical data only once.

Because chunks are stored **under their hash**, identical chunks automatically land in the same place. ♻️
- The same video saved in two of your folders? Its chunks have the same hashes, so they're stored once.
- A popular file (a famous meme, a common software installer) saved by a million users? Stored **once**, referenced a million times.

Step by step, a second user uploading an 8 MB file the first user already uploaded:

| Step | What happens |
|---|---|
| 1 | The app splits it into two 4 MB chunks and hashes them: the same two hashes as user 1's |
| 2 | upload-intent sends the hashes |
| 3 | The server already has both: missing list is **empty** |
| 4 | The app uploads **nothing** and commits a version referencing the existing chunks |
| result | new storage used: **essentially zero**; upload time: almost instant ⚡ |

You pay for bytes **once**, however many files point at them.

At 100 PB, even modest duplication saves an enormous amount of money. If just 10 percent of all chunks are duplicates:

| Sum | Saving |
|---|---|
| 100 PB × 0.10 | **10 PB** never stored 💰 |

One subtlety to know: because shared chunks belong to many files, you can't delete a chunk just because one user deleted their file. The system must check that **no** version still references it first.`,words:["de-duplication"],quiz:{q:"A second user uploads an 8 MB file identical to one already stored. How much new storage does it use?",options:["Essentially none","8 MB","16 MB"],answer:0,why:"Its two chunks have the same hashes as the stored ones, so nothing is uploaded; the new version just references the existing chunks."}},{emoji:"✏️",title:"Benefit 3: delta sync",explain:{what:"Delta sync uploads only the chunks that changed; the new version reuses the unchanged chunks' hashes.",how:"Re-chunk and re-hash the edited file, upload only chunks with new hashes, and commit a version whose list mixes reused and new hashes.",why:"A one-word edit to a 40 MB file sends 4 MB instead of 40 MB. Inserts near the start shift fixed chunk boundaries, which content-defined chunking avoids at the cost of extra work to build."},body:`You fix one typo in a **40 MB** document. What gets uploaded?

**Delta sync** (a **delta** is a difference) means uploading only the parts that changed.

| Step | Sum | Result |
|---|---|---|
| chunks in the document | 40 MB ÷ 4 MB | 10 chunks |
| chunks containing the typo | typically 1 | 1 chunk changes |
| uploaded | 1 × 4 MB | **4 MB, not 40 MB** ✅ |

Step by step:
1. The app re-chunks the edited file and hashes each chunk.
2. Nine hashes are identical to version 7's; one is new.
3. upload-intent: the server is missing only that one.
4. Upload 4 MB, then commit version 8, whose chunk list **reuses the nine unchanged hashes**:

\`\`\`text
v7: [h1, h2, h3, h4, h5, h6, h7, h8, h9, h10]
v8: [h1, h2, h3, h4, h5, h6, H7, h8, h9, h10]     (only chunk 7 changed)
\`\`\`

And the other devices download only \`H7\` too. 🎉 Bonus: version history is nearly free, because old versions share most of their chunks with new ones.

**A trade-off worth naming.** Fixed-size chunks have a weakness: **inserting** bytes near the **start** of a file shifts every chunk boundary after it, so every later chunk looks changed. 😬

\`\`\`text
before: [AAAA][BBBB][CCCC]
insert X at the start: [XAAA][ABBB][BCCC][C]   <- every chunk looks new!
\`\`\`

**Content-defined chunking** fixes this by cutting chunks wherever the **content itself** matches a pattern (found using a fingerprint computed over a small sliding stretch of bytes), so boundaries stay put after an insert. It's more complex. Mention it; don't build it.`,words:["delta sync","content-defined chunking"],quiz:{q:"You insert one byte at the very start of a large file. With fixed 4 MB chunks, roughly how many chunks look changed?",options:["Just the first one","None","Almost all of them, because every boundary shifts"],answer:2,why:"Every later byte moves along by one, so every fixed-size chunk's bytes (and hash) change. Content-defined chunking keeps boundaries stable."}},{emoji:"🔄",title:"Keeping devices in sync: the change cursor",explain:{what:"Each user's changes are numbered in order; a device's cursor is the number of the last change it applied, and it syncs by asking for changes since its cursor.",how:"A commit writes the version and a numbered change row together; the notification service nudges other devices; each device fetches changes after its cursor, downloads missing chunks and advances its cursor.",why:"Nudges make sync feel instant, while the cursor guarantees a device that missed nudges (or was off for a week) still gets every change, in order."},body:`How do your phone and tablet find out about the laptop's edit?

Every change a user makes (new version, rename, delete) gets a row in the \`changes\` table with that user's **next number**: 101, 102, 103... That number is a **cursor**: a bookmark meaning "I have seen all changes up to here". Each device remembers the last cursor it has applied. 🔖

Step by step:
1. The laptop commits report.docx **v8**. The metadata service writes the new version **and** a change row with cursor **104**, in **one transaction** (both happen or neither does).
2. The notification service tells the user's other online devices *"something changed"*. It sends this over a connection each device keeps open: a **WebSocket** (a connection both sides keep open so the server can send at any moment) or **long polling** (the device asks and the server holds the request until there's news). The message carries **no data**, just a nudge. 👉
3. The phone, whose cursor is **103**, calls \`GET /changes?cursor=103\`, receives change 104, downloads **only the chunks of v8 it lacks**, and sets its cursor to 104.
4. A tablet that was **off for a week** asks with cursor **95** and receives changes 96 to 104 in order.

| Device | Its cursor | Asks for | Gets |
|---|---|---|---|
| phone | 103 | changes after 103 | 104 |
| tablet (off a week) | 95 | changes after 95 | 96, 97, ..., 104 |
| laptop (made the change) | 104 | nothing new | |

Why a nudge **plus** a cursor, not just sending the change? Because nudges can be missed (phone asleep, connection dropped), but the cursor never lies: whenever a device asks, it gets **everything** since its bookmark.

And since commit happens only after every chunk is stored, and metadata is strongly consistent, **no device is ever told about a version whose bytes are missing**.`,words:["cursor","WebSocket","long polling"],quiz:{q:"A device with cursor 210 reconnects. The latest change is 215. What does it request and receive?",options:["Changes after 210: 211 to 215","Only change 215","All changes from 1"],answer:0,why:`The cursor says "I've applied everything up to 210". It asks for changes after 210 and gets 211 to 215, in order.`}},{emoji:"⚔️",title:"Conflicts: two devices, one file",explain:{what:"A conflict is two devices changing the same file starting from the same version. The design rejects the stale commit and keeps a conflicted copy instead of overwriting.",how:"Each commit carries its base version; if it isn't the latest, the server returns 409 Conflict and the device saves its edit as a separate conflicted copy for the user to resolve.",why:"Last-writer-wins silently discards someone's work. Version history lets the server detect a stale base and keep both edits."},body:`Both the laptop and the phone start from report.docx **v7**, and both are edited **offline** (on a plane, say). ✈️ Then both reconnect.

| Time | Event | Latest in metadata | Result |
|---|---|---|---|
| 09:00 | both devices hold v7 | v7 | |
| 10:00 | phone reconnects, commits with baseVersion 7 | v7 matches → becomes **v8** | accepted ✅ |
| 10:05 | laptop reconnects, commits with baseVersion 7 | latest is v8, **not 7** | **409 Conflict** ⚠️ |
| 10:05 | laptop saves its edit as "report (conflicted copy, laptop).docx" and commits it as a new file | v8 plus the new file | **both edits kept** ✅ |

**The tempting alternative: last-writer-wins.** Whoever commits last simply overwrites. Here, the laptop's commit would overwrite v8, **silently discarding the phone's edit**. The user would never even know their work vanished. 😱 That breaks our top requirement: never lose work.

**Our approach, step by step:**
1. Every commit says which version it was based on (\`baseVersion\`).
2. If that isn't the latest, reject with 409 Conflict.
3. The losing device saves its edit as a **conflicted copy**: a separate file, clearly named.
4. The user opens both and decides what to keep.

Simple, honest, and what real products do. **Version history** in the metadata is what makes it possible: we always know which version an edit started from.

**Real-time co-editing** (two people typing in the same document at the same moment, like Google Docs) needs much heavier techniques: **operational transforms** or **CRDTs**, which combine individual keystrokes. Name them and leave them. ✋`,words:["last-writer-wins","conflicted copy","operational transforms","CRDT"],quiz:{q:"Why is last-writer-wins a bad default for file sync?",options:["It's too slow","It silently overwrites and loses one device's edits","It creates too many copies"],answer:1,why:"The later commit replaces the earlier one with no warning, so one person's work disappears. Keeping a conflicted copy loses nothing."}},{emoji:"🧯",title:"Bottlenecks and trade-offs",explain:{what:"The remaining pressure points: sharing, storage cost and popular downloads, plus the consistency choices the design made.",how:"Check shares on each request and add change rows for every participant; compress text chunks, move old versions to cold storage and cap history; serve hot files via the CDN.",why:"Naming each cost and trade-off (strong metadata, eventual content, conflicted copies) shows the design is deliberate, not accidental."},body:`**Sharing.** The \`shares\` table is checked on every metadata request (can this person see this file?). When something in a **shared** folder changes, add a change row for **each participant**, so all their devices sync through the same cursor mechanism. 👥

**Cost.** 100 PB is expensive. Three levers:
- **compress** text-like chunks (squeeze them into fewer bytes; documents shrink a lot, photos and videos barely at all);
- move old versions to **cold storage**: cheaper storage tiers that are slower to read, fine for files nobody opens; 🧊
- cap history by age or count (say, 30 days or 100 versions).

**Hot downloads.** A widely shared file (a viral video, a company-wide document) gets downloaded by thousands. Serve it through the **CDN**, so copies sit close to users and object storage isn't hammered.

**The choice made, said out loud:**

| Part | Choice | Cost | Why it's worth it |
|---|---|---|---|
| metadata | **strong consistency** | a little extra waiting on commits | never show a file that doesn't exist |
| content copies | **eventual consistency** | copies lag briefly | safe, because content never changes and appears only after it's stored |
| conflicts | conflicted copy | user sometimes resolves by hand | never lose work |
| uploads | direct to storage | presigned URL machinery | servers never become the bottleneck |`,words:["compress","cold storage"],quiz:{q:"Which part of the system needs strong consistency?",options:["The copies of chunk bytes in other regions","The CDN","The metadata: names, versions and chunk lists"],answer:2,why:"Users must never see a file that doesn't exist or an old version after a new one. Content can lag safely because it never changes."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Storing files in the database.** It feels tidy: one place for everything. But it's slow and expensive. Fix: object storage for bytes; hashes (references) in the database.
2. **Streaming bytes through app servers.** It's the obvious first design. Fix: presigned URLs, so bytes go directly to object storage.
3. **Uploading whole files.** Without chunks, a dropped connection restarts 10 GB, and a one-line edit re-uploads everything. Fix: 4 MB chunks named by hash.
4. **Committing before chunks are stored.** Other devices would be told about a version they can't download. Fix: upload, confirm, **then** commit.
5. **Polling file contents to detect changes.** Wasteful and slow. Fix: a notification nudge plus "changes since my cursor".
6. **Last-writer-wins.** It loses work silently. Fix: detect a stale base version, reply 409, keep a conflicted copy.
7. **Deleting shared chunks too eagerly.** A chunk may belong to many files. Fix: delete only when no version references it.`,quiz:{q:"A design commits the new version first, then uploads the chunks. What can go wrong?",options:["Nothing, order doesn't matter","Other devices may be told about a version whose chunks don't exist yet (or never arrive)","Uploads become faster"],answer:1,why:"The commit announces the version to every device. If chunks are missing, those devices can't download it. Upload and confirm first, then commit."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Say the structural insight in the first few minutes:** *"Metadata in a relational database, content in object storage, and bytes go directly there through presigned URLs."* 🏗️

**Then go deep on chunking and its three benefits**, using the 10 GB example: resumable (1 GB re-sent instead of 10), de-duplication (identical chunks stored once by hash), delta sync (one changed chunk uploaded).

**If pushed on correctness**, explain the cursor, and why committing **after** upload means no version ever points at missing data.

**Finish with conflicts**: name last-writer-wins, reject it, describe the conflicted copy.

**Sample lines:**
> *"Our servers never touch file bytes: the block service issues presigned URLs scoped to one object and a 15-minute window, the client uploads straight to object storage, then commits."*
> *"Metadata needs strong consistency so you never see a file that doesn't exist; content can be eventually consistent because it never changes."*

**Follow-ups to expect:**

| They ask | You answer |
|---|---|
| "How do you know which chunks the server has?" | the client sends the hash list; the server replies with the missing ones |
| "What stops someone reusing a presigned URL?" | scoped to one object, short expiry, and a signature that breaks if altered |
| "Which data must be strongly consistent?" | metadata |
| "Why not upload through the app servers?" | hundreds of MB per second would make them the bottleneck |
| "Two devices edit offline?" | 409 on the stale commit, keep a conflicted copy, never last-writer-wins |`,quiz:{q:'An interviewer asks "what stops someone reusing a presigned URL forever?" Best answer?',options:[`"It's scoped to one object, expires after a short time, and any change breaks its signature."`,'"Nothing, but people are honest."','"We change the storage password daily."'],answer:0,why:"Presigned URLs are deliberately narrow: one object, one action, a short expiry, and a signature covering all of it."}},{emoji:"🏁",title:"Recap: your sync service, start to finish",body:`You can now design a Dropbox-like service:

- 🗂️ **Metadata** (names, versions, chunk lists) is small, changing and needs **strong consistency**: a **relational database** sharded by user. **Content** is huge and **immutable**: **object storage**.
- 🚧 File bytes **never pass through app servers**; that would waste bandwidth and make them the **bottleneck**.
- 🎟️ The **block service** issues **presigned URLs** scoped to **one object** and a **short time window**; the client uploads directly, then **commits** the version.
- 🧩 **4 MB chunks** named by **SHA-256 hash** give three benefits: ⏯️ **resumable uploads** (a 10 GB upload dropped at 90 percent re-sends 1 GB), ♻️ **de-duplication** (identical chunks stored once), ✏️ **delta sync** (only changed chunks uploaded).
- 📋 Each version's metadata holds its **ordered list of chunk hashes**. **Commit only after all chunks are stored**, so no version points at missing data.
- 🔄 Devices sync with a **nudge** plus **"changes since my cursor"**.
- ⚔️ **Last-writer-wins silently loses work.** Reject stale-base commits with 409 and keep a **conflicted copy**; version history makes it possible.

Next up: the **✅ Check** step. You'll explain three of these out loud. You've got this! 🎉`,quiz:{q:"Last one! A 10 GB upload with 4 MB chunks drops at 90 percent. How much is re-sent?",options:["10 GB","9 GB","1 GB (250 chunks)"],answer:2,why:"10,000 MB ÷ 4 = 2,500 chunks; 2,250 are stored; the missing 250 × 4 MB = 1 GB is all that's re-sent."}}],glossary:[{term:"sync",meaning:"Keeping copies in several places matching each other, like the same folder on your laptop and phone."},{term:"client",meaning:"The app on someone's laptop or phone: the part that asks for things."},{term:"server",meaning:"A program on a remote computer that receives requests and answers them."},{term:"request",meaning:'A message asking a server for something, like "upload this file".'},{term:"response",meaning:"The server's answer to a request."},{term:"API",meaning:"The list of requests a service accepts and what each returns, like a menu."},{term:"database",meaning:"A program that stores neat, structured records permanently and lets you look them up."},{term:"metadata",meaning:"Data about a file rather than its contents: name, folder, size, owner, version, list of chunks."},{term:"content",meaning:"A file's actual bytes: the document, photo or video itself."},{term:"relational database",meaning:"A database that stores data in tables of rows and columns and supports transactions."},{term:"transaction",meaning:"A group of changes that all succeed or all fail together."},{term:"object storage",meaning:"A service for storing large blobs of bytes under names, cheaply and very safely. Amazon S3 is the best known."},{term:"Amazon S3",meaning:"Amazon's object storage service, the best-known example."},{term:"durability",meaning:"The guarantee that saved data is never lost, usually by keeping several copies in different places."},{term:"immutable",meaning:"Never changed once written. Editing creates a new version instead."},{term:"reference",meaning:"A small pointer saying where something is stored, like a chunk's hash naming where its bytes live."},{term:"consistency",meaning:"How up to date every reader's view of the data is guaranteed to be."},{term:"strong consistency",meaning:"Every reader always sees the latest committed change."},{term:"eventual consistency",meaning:"Copies may briefly lag behind, but they all catch up soon."},{term:"region",meaning:"A group of data centres in one part of the world."},{term:"data centre",meaning:"A building full of servers, with power, cooling and fast connections."},{term:"version",meaning:"A numbered snapshot of a file. Each save creates a new version."},{term:"requirements",meaning:"The agreed list of what the system must do and how well."},{term:"GB",meaning:"Gigabyte: about a billion bytes, or a thousand megabytes."},{term:"byte",meaning:"A tiny unit of data, enough to store about one letter."},{term:"version history",meaning:"The list of a file's older versions, which you can go back to."},{term:"conflict",meaning:"Two devices changed the same file starting from the same version."},{term:"bandwidth",meaning:"How many bytes per second a connection can carry, like the width of a pipe."},{term:"latency",meaning:"How long one request takes, from asking to getting the answer."},{term:"MB",meaning:"Megabyte: about a million bytes."},{term:"TB",meaning:"Terabyte: about a trillion bytes, or a thousand gigabytes."},{term:"PB",meaning:"Petabyte: about a thousand terabytes."},{term:"peak",meaning:"The busiest moment of the day, usually a few times the average."},{term:"bit",meaning:"The smallest unit of data, a single 0 or 1. A byte is 8 bits; network speeds are counted in bits."},{term:"gigabit",meaning:"A billion bits. 5.6 gigabits per second is about 700 megabytes per second."},{term:"sharded",meaning:"Split across many machines, each holding one slice of the data, here by user id."},{term:"POST",meaning:"The type of web request that sends or creates something."},{term:"GET",meaning:"The type of web request that fetches something without changing it."},{term:"commit",meaning:'Make a change official and permanent, such as recording "version 8 now exists".'},{term:"HTTP status code",meaning:"A three-digit number in every web response saying what happened, like 200 (OK) or 409 (Conflict)."},{term:"table",meaning:"A grid of data in a database, like a spreadsheet: one row per item, one column per piece of information."},{term:"load balancer",meaning:"A traffic cop that hands each request to one of several identical servers."},{term:"metadata service",meaning:"The part of the system that manages the catalogue: listing folders, committing versions, recording changes."},{term:"block service",meaning:"The part of the system that checks permissions and hands out presigned URLs for uploading and downloading chunks."},{term:"notification service",meaning:"The part of the system that nudges a user's other devices when something changes."},{term:"CDN",meaning:"Content delivery network: servers around the world holding copies of popular files close to users."},{term:"application server",meaning:"A server running your own code, as opposed to a storage service run by someone else."},{term:"bottleneck",meaning:"The narrowest point that limits how fast everything can flow, like the neck of a bottle."},{term:"URL",meaning:"A web address, like https://storage.example.com/chunks/63c1dd95."},{term:"presigned URL",meaning:"A link signed by your server that allows one action on one specific object for a short time."},{term:"signature",meaning:"A code computed from a message and a secret that proves who created it; changing the message breaks it."},{term:"secret",meaning:"A private value known only to trusted services, used to make signatures."},{term:"time window",meaning:"A limited stretch of time, such as the 15 minutes a presigned URL stays valid."},{term:"chunk",meaning:"A fixed-size piece of a file, here 4 MB."},{term:"hash",meaning:"A short fingerprint computed from bytes. Identical bytes always give the identical hash; different bytes practically never do."},{term:"SHA-256",meaning:"A widely used hash recipe that produces a 64-character fingerprint."},{term:"Python",meaning:"A programming language (words and rules for instructing a computer) that reads almost like English."},{term:"import",meaning:"The Python word that loads a ready-made toolbox of code, like import hashlib."},{term:"variable",meaning:"A named box in a program that holds a value, like CHUNK."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with # and the computer ignores it."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back a result."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"list",meaning:"An ordered collection of items in Python, written with square brackets []."},{term:"for loop",meaning:"Code that repeats the indented lines once for each item in a sequence."},{term:"len",meaning:"A Python tool that gives the length of something, like the number of bytes in a file."},{term:"range",meaning:"A Python tool that counts: range(0, 10, 4) gives 0, 4, 8."},{term:"slice",meaning:"Cutting out part of a sequence: data[0:4] gives the first four bytes."},{term:"string",meaning:"A piece of text in a program, like a 64-character hash."},{term:"append",meaning:"Add an item to the end of a list."},{term:"return",meaning:"Inside a function, hands the result back and stops the function."},{term:"if",meaning:'The Python word for "only do this when the condition is true".'},{term:"set",meaning:'A Python collection, written with curly brackets, built for quick "is it in here?" checks.'},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"resumable upload",meaning:"An upload that can carry on from where it stopped instead of starting over."},{term:"de-duplication",meaning:"Storing identical data only once."},{term:"delta sync",meaning:"Uploading only the parts of a file that changed (a delta is a difference)."},{term:"content-defined chunking",meaning:"Cutting chunks wherever the content matches a pattern, so boundaries stay put when bytes are inserted."},{term:"cursor",meaning:'A bookmark number meaning "I have seen all changes up to here".'},{term:"WebSocket",meaning:"A connection both sides keep open, so the server can send a message at any moment."},{term:"long polling",meaning:"The device asks for news and the server holds the request open until there is some."},{term:"last-writer-wins",meaning:"Resolving clashes by letting whoever saved last overwrite everything. Silently loses work."},{term:"conflicted copy",meaning:"A separate, clearly named file holding one device's clashing edit, so the user can decide what to keep."},{term:"operational transforms",meaning:"A technique for real-time co-editing that adjusts each person's edits so they fit together."},{term:"CRDT",meaning:"Conflict-free replicated data type: a way of storing data so edits made in different places always merge cleanly."},{term:"compress",meaning:"Squeeze data into fewer bytes without losing anything."},{term:"cold storage",meaning:"Cheaper storage that is slower to read, for data that's rarely opened."}]};export{e as default};
