const e={id:"sd-example-news-feed",unitId:"design-worked-examples",order:3,title:"Worked example: news feed",summary:"A news feed shows each user recent posts from the people they follow, newest first. The whole interview turns on one decision: build each user's feed when a post is written (fan-out on write, or push) or when the feed is read (fan-out on read, or pull), and what to do about celebrities with tens of millions of followers. This lesson walks the full design, traces both approaches by hand, and explains the hybrid that real systems use, plus cursor pagination and why the feed stores only post ids.",keyPoints:["Draw two separate paths: publishing a post (write path) and loading a feed (read path).","Fan-out on write pushes each new post id into every follower's precomputed feed at post time: one cheap lookup per feed load, but costly for huge follower counts and wasted on inactive users.","Fan-out on read gathers recent posts from everyone you follow at request time: cheap writes, but slow reads that hit the database hard.","Hybrid: push for normal authors, pull for celebrities above a follower threshold, and merge the two at read time.","Paginate with a cursor (the last post seen), because page numbers shift and duplicate posts when new ones arrive.","The feed cache holds post ids only; content is fetched from a shared post cache and media from object storage behind a CDN, so editing a post never rewrites millions of feeds."],body:"",resources:[{title:"Hello Interview: Design Facebook's news feed",url:"https://www.hellointerview.com/learn/system-design/problem-breakdowns/fb-news-feed",type:"article",free:!0},{title:"System Design Primer: Design the Twitter timeline and search",url:"https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/twitter/README.md",type:"article",free:!0},{title:"Hello Interview: Design Instagram",url:"https://www.hellointerview.com/learn/system-design/problem-breakdowns/instagram",type:"article",free:!0}],video:{youtubeId:"Qj4-GruzyDU",title:"Design FB News Feed System Design Interview w/ ex: Meta Senior Manager",channel:"Hello Interview"},check:[{q:"Explain fan-out on write versus fan-out on read in terms of what work happens when, and which one makes feed loads feel instant.",rubric:["Fan-out on write pushes each new post id into every follower's feed cache at post time","Fan-out on read queries recent posts from everyone you follow at request time","Push gives O(1) reads so feeds feel instant; pull is cheap on writes but slow on reads","Push wastes work for inactive users and is painful for huge follower counts"]},{q:"A celebrity with 50 million followers posts. What breaks in a pure push design and how does the hybrid approach fix it?",rubric:["One post becomes 50 million cache writes that take minutes and flood the workers","Hybrid: push for normal users, pull for celebrity accounts above a follower threshold","Merge the precomputed feed with celebrity posts at read time","Followers of the celebrity still see the post with low latency because the merge is a small query"]},{q:"Why does the lesson insist on cursor-based pagination and on storing only post ids in the feed cache?",rubric:["Page numbers break when new posts arrive and shift positions; a cursor (last seen id or timestamp) is stable","Storing ids keeps the per-user feed small and lets post content be hydrated from a shared post cache","Media lives in object storage behind a CDN, so the feed never carries bytes","Separating ids from content means an edit to a post does not require rewriting every follower's feed"]}],bites:[{emoji:"📬",title:"Two hundred diaries",body:`You follow 200 friends, and each one keeps a diary. 📔 How do you catch up on their news?

**Option 1: visit them.** Every time you want news, walk to all 200 houses, read each latest entry, then sort everything by date. That takes all afternoon, every time. 🚶‍♀️

**Option 2: they post it to you.** Each friend drops a photocopy of every new entry through your letterbox the moment they write it. Catching up is just picking up your own pile. Instant! 📬 But spare a thought for the friend with **ten million followers**: they'd spend their whole life at the photocopier.

That's the **news feed** problem, the classic design question at companies like Meta (Facebook, Instagram). People post; their followers see a list of recent posts from everyone they follow. With a few thousand users, anything works. With hundreds of millions of users opening their feed many times a day, and a few accounts followed by **tens of millions**, the choice between "collect when someone reads" and "deliver when someone writes" decides whether the feed loads in a tenth of a second or ten seconds.

**In this lesson you'll learn to:**
- draw the "posting" path and the "reading" path separately,
- explain push, pull and the hybrid real systems use, with numbers,
- handle the famous "what happens when a celebrity posts?" follow-up,
- and justify two details interviewers love: bookmarks instead of page numbers, and storing only post ids in the feed.`,words:["news feed"],quiz:{q:"In the diary story, which option makes catching up instant for YOU?",options:["Visiting all 200 houses","Friends posting copies through your letterbox as they write","Asking one friend to summarise"],answer:1,why:"If copies arrive as they're written, catching up is just reading your own pile. The cost moved to the writers, which is a problem for someone with millions of followers."}},{emoji:"🍽️",title:"The cast: users, posts and feeds",explain:{what:"A feed is the ordered list of recent posts from everyone a user follows. Followers receive your posts; followees are the people whose posts you read.",how:"When someone writes, the post must reach all their followers; when someone reads, the feed must gather posts from all their followees.",why:"Every design choice in this lesson is about whether the work happens on the followers side (when writing) or the followees side (when reading)."},body:`The technical words first, then the social ones.

- The **client** is the app on your phone. It sends a **request** (a message asking for something, like "show my feed") to a **server**: a computer, or the program on it, that answers requests. The answer is the **response**. Diner, order, kitchen, plate. 🍽️
- A **database** is the program that stores data permanently: every post ever written, who follows whom. The archive.

And the social words:

| Word | Meaning | Example |
|---|---|---|
| **follower** | someone who follows you | if Ana follows Ben, Ana is Ben's follower |
| **followee** | someone you follow | Ben is Ana's followee |
| **post** | one thing someone shared | "Lovely sunset 🌅" |
| **post id** | a unique number naming one post | 991 |
| **feed** | the ordered list of posts a user sees, newest first | Ana's home screen |

So Ana's feed = recent posts from all of Ana's followees, newest first.

The arrows go both ways and that matters:
- Ben **writes** a post: it must reach all of Ben's **followers**.
- Ana **reads** her feed: it must gather from all of Ana's **followees**.

\`\`\`text
   Ben's followers            Ana's followees
   (who receive Ben's posts)  (whose posts Ana reads)
        Ana  Dev  ...              Ben  Cleo  ...
          ^   ^                      |    |
          |   |                      v    v
          [ Ben ] --posts-->       [ Ana's feed ]
\`\`\`

Keep "followers" (outgoing, at write time) and "followees" (incoming, at read time) straight, because the whole lesson is about which side pays.`,words:["client","request","server","response","database","follower","followee","post id","feed"],quiz:{q:"Ana follows Ben. Which statement is right?",options:["Ben is Ana's follower","Ana is Ben's followee","Ana is Ben's follower, and Ben is Ana's followee"],answer:2,why:"The person who follows is the follower (Ana). The person being followed is the followee (Ben)."}},{emoji:"🛤️",title:"Two paths: posting and reading",explain:{what:"The write path is what happens when someone publishes a post; the read path is what happens when someone loads their feed.",how:"Draw them as two separate flows. The work of matching posts to readers can be placed on either path: at write time or at read time.",why:"Reads are far more frequent and must be fast, while writes can be a little slow. Seeing the paths separately shows where the work should go."},body:`A feed system has two completely separate journeys. Draw them separately, always.

**The write path: publishing a post.** Ben taps "Share". The system must save his post and, at some point, make it show up for his followers.

**The read path: loading a feed.** Ana opens the app. The system must produce her list of recent posts, fast.

Why separate them? Because they're wildly different in size and in what "good" means:

| | Write path (posting) | Read path (loading a feed) |
|---|---|---|
| how often | rare: most people post rarely | constant: people open feeds many times a day |
| what matters most | saving the post safely | **speed**: the feed must appear almost instantly |
| how slow can it be | a few seconds for followers to see it is fine | well under a second, or users get bored |

That "how slow" row uses **latency**: how long one request takes, from tap to answer. For feeds, low read latency is everything.

Notice: someone has to do the work of **matching posts to readers**. It can be done:
- at **read** time (when Ana opens the app), or
- at **write** time (when Ben posts).

Doing it at write time makes reads fast but writes heavy. Doing it at read time makes writes cheap but reads heavy. Those are the two famous approaches, and you're about to meet both. ⚖️`,words:["write path","read path","latency"],quiz:{q:"Which path must have the lowest latency in a feed system?",options:["The read path, because people load feeds constantly and expect them instantly","The write path, because posts are rare","Both exactly the same"],answer:0,why:"Feeds are loaded far more often than posts are written, and users notice every slow load. A post reaching followers a few seconds late is fine."}},{emoji:"🚶",title:"Fan-out on read (pull)",explain:{what:"Fan-out on read (pull) gathers recent posts from everyone you follow at the moment you load your feed.",how:"Fetch your followee list, query each one's recent posts, merge and sort by time, return the top 20. Posting is just one save.",why:"Writes are cheap, but each read costs one lookup per followee (O(n)), paid on every load, which overwhelms the database at scale."},body:`**Fan-out** means delivering one thing to many places, or gathering from many places into one, like one letter copied to every follower. 📨

**Fan-out on read**, also called **pull**, does the gathering **when the feed is requested**. Store only the posts. When Ana opens her feed:

1. Fetch the list of people Ana follows.
2. For each one, run a **query** (a request to the database for data) for their recent posts.
3. **Merge** all those lists into one: combine them, and **sort** by time, newest first.
4. Return the top 20.

Writing a post is trivial: one save. ✅ Reading is expensive: every followee is one more lookup. Count it:

| Ana follows | Lookups per feed load |
|---|---|
| 2 | 2 |
| 200 | 200 |
| 2,000 | 2,000 |

The work grows **in step with** the number of followees, and it's paid on **every single** feed load.

Programmers describe how work grows using **Big-O** notation. **O(n)** (say "O of n") means the work grows in step with n, here the number of followees. So pull's read cost is **O(n) in followees**.

At scale that's brutal: if 35,000 people open their feeds every second and each follows 200 accounts, that's 35,000 × 200 = **7 million** lookups a second. 🔥 The database melts.

This is visiting all 200 houses every time you want news.`,words:["fan-out","fan-out on read","pull","query","merge","Big-O","O(n)"],quiz:{q:"With pull, a user following 1,000 accounts opens their feed. Roughly how many lookups?",options:["1","20","1,000"],answer:2,why:"Pull queries each followee's recent posts on every load: 1,000 followees means about 1,000 lookups. That's O(n) in followees."}},{emoji:"📮",title:"Fan-out on write (push)",explain:{what:"Fan-out on write (push) adds each new post id to every follower's ready-made feed list at the moment the post is written.",how:"When someone posts, look up their followers and insert the post id at the front of each follower's cached list. Loading a feed is then a single list read.",why:"Reads become O(1) and feel instant, which matters because reads vastly outnumber writes. The price is O(n) work per post in followers."},body:`**Fan-out on write**, also called **push**, does the delivering **when the post is created**.

Keep a **precomputed feed** for every user: a ready-made list of post ids, newest first, kept in a **cache** (a very fast store of data in memory, so it can be read without a slow trip to the database). Ana's list might be \`feed:ana -> [991, 987, 950, ...]\`.

When Ben posts:
1. Save the post.
2. Look up Ben's followers.
3. Add the new post id to the front of **each follower's** list.

When Ana opens her feed: **read one list**. Done. ⚡ However many people she follows, it's one lookup. That's **O(1)** (say "O of one"): a fixed amount of work regardless of size. That's why push feeds feel instant.

The cost moved to writing: one insert **per follower**, O(n) in followers, paid once per post. Count it, assuming the background programs doing the fan-out manage **100,000 inserts per second**:

| Followers | Inserts | Time at 100,000 per second |
|---|---|---|
| 1,000 | 1,000 | 1,000 ÷ 100,000 = 0.01 seconds |
| 1 million | 1,000,000 | 1,000,000 ÷ 100,000 = 10 seconds |
| 1 billion | 1,000,000,000 | 10,000 seconds, nearly **three hours** 🤯 |

One post, three hours of work. That's the friend stuck at the photocopier.

| | Pull (fan-out on read) | Push (fan-out on write) |
|---|---|---|
| cost to post | 1 save | 1 insert per follower |
| cost to load a feed | 1 lookup per followee, every time | 1 lookup |
| feels | slow to read | **instant** to read |`,words:["fan-out on write","push","precomputed feed","cache","O(1)"],quiz:{q:"With push, why does loading a feed take one lookup no matter how many accounts you follow?",options:["Because the feed was already built when the posts were written","Because push ignores followees","Because the database is faster"],answer:0,why:"Each followee's posts were inserted into your list as they were written, so reading is just fetching that one list."}},{emoji:"🤝",title:"Which deal is better?",explain:{what:"Comparing push and pull: same feed, different timing and amount of work.",how:"Because feed loads outnumber posts about 100 to 1, doing work once at write time (push) to make every read cheap usually wins.",why:"Push still breaks for authors with huge follower counts and wastes work on inactive users, while pull makes every read slow, so real systems combine them."},body:`Both approaches produce **the same feed**. They differ only in **when** the work is done and **how much**.

Here's the key fact: **feed loads vastly outnumber posts**. In a typical app, about 100 feed loads happen for every post written (we'll derive that soon).

So compare the total work for one post by an author with 200 followers, and those followers' reads:

| | Work at write | Work at read |
|---|---|---|
| push | 200 inserts, once | each load: 1 lookup |
| pull | 1 save | each load: 1 lookup per followee, maybe 200 |

Paying a little **once** at write time to make the **frequent** operation cheap is usually the right deal. Like a restaurant that preps vegetables in the morning so every order during the rush is quick. 🥕

**But push has two catches:**

1. **Huge follower counts.** One post from someone with 50 million followers means 50 million inserts. Minutes of work, flooding everything. 💥
2. **Inactive users.** Push builds feeds for everyone, including people who haven't opened the app in months. All those inserts are wasted.

And pull has one big catch: **every read is slow and hits the database hard**, especially for people who follow thousands of accounts.

So neither pure approach wins at scale. Keep these catches in mind: the **hybrid** later fixes them by using each approach where it's cheap.

| Approach | Reads | Writes | Breaks when... |
|---|---|---|---|
| pull | slow, O(n) in followees | cheap | users follow many accounts and read often |
| push | instant, O(1) | O(n) in followers | an author has millions of followers |`,quiz:{q:"What are push's two weaknesses?",options:["Huge follower counts make writes explode, and it wastes work on inactive users","Slow reads and expensive storage","It can't show newest posts first"],answer:0,why:"Push makes reads instant, but a celebrity's post means millions of inserts, and feeds get built for people who never open them."}},{emoji:"🗣️",title:"Step 1: clarify the requirements",explain:{what:"The agreed needs: post, see a chronological feed, scroll for more, follow; load in under 500 ms, stay available, accept a few seconds' delay, but show authors their own posts at once.",how:"Ask about ranking, likes and follow style; write functional and non-functional lists on the board.",why:"Accepting eventual consistency lets delivery happen in the background, and the read-your-writes rule tells you to make the author's own post appear immediately."},body:`Now the interview. First, agree what we're building. These agreed needs are the **requirements**.

**Functional** (what it does):
- publish a post (text, optional image);
- see a feed of posts from followees, newest first;
- load more by scrolling;
- follow and unfollow.

Questions worth asking:
- **Ranking?** A **chronological** feed is simply in time order. A **ranked** feed scores posts (by how close you are to the author, how popular the post is) and shows the best first. Start chronological; mention ranking as an extension.
- **Likes and comments?** Defer them.
- **One-way follow or mutual friendship?** One-way (like Instagram) is simpler.

**Non-functional** (how well):
- feed loads in under about **500 milliseconds** (half a second; a millisecond is a thousandth of a second);
- **highly available**: it should almost never be down;
- **eventual consistency is fine**: it's OK if a new post reaches followers a few seconds late, as long as every copy catches up eventually;
- **but** the author must see their **own** post immediately. This promise is called **read-your-writes**. If Ben posts and it's missing from his own screen, he'll think the app lost it. 😱

Why does "eventual consistency is fine" matter so much? Because it gives us permission to do the delivery work **in the background**, a few seconds later, instead of making Ben wait.`,words:["requirements","chronological","ranked","millisecond","highly available","eventual consistency","read-your-writes"],quiz:{q:"Why is eventual consistency acceptable for feeds?",options:["A post reaching followers a few seconds late harms nobody","Feeds are never read","It makes posts permanent"],answer:0,why:"Nobody notices a post arriving in their feed a few seconds late, so the system can deliver in the background. Only the author must see it immediately."}},{emoji:"🧮",title:"Step 2: estimate",explain:{what:"Rough numbers: about 35,000 feed reads and 350 posts per second (100 to 1), 69,000 fan-out inserts per second, a 1.2 TB feed cache, and 8 minutes of fan-out for one celebrity post.",how:"Multiply users by actions, divide by 86,400 seconds; multiply posts by average followers for fan-out; multiply users by ids by bytes for cache size.",why:"The 100 to 1 ratio justifies push, the 1.2 TB says the cache must be split across machines, and the 8-minute figure proves pure push fails for celebrities."},body:`Numbers turn opinions into decisions. A day has 86,400 seconds.

**Feed reads:**

| Step | Sum | Result |
|---|---|---|
| reads per day | 300 million daily users × 10 feed opens | 3 billion |
| per second | 3,000,000,000 ÷ 86,400 | about **35,000** |
| at **peak** (busiest moment) | about 3 × | about **100,000** |

**Posts:**

| Step | Sum | Result |
|---|---|---|
| posts per day | 1 in 10 users posts once: 30 million | 30,000,000 |
| per second | 30,000,000 ÷ 86,400 | about **350** |

Reads outnumber writes about **35,000 to 350 = 100 to 1**. ✅

**Fan-out work under push:** 30 million posts × 200 followers on average = 6 billion inserts a day; ÷ 86,400 = about **69,000 inserts per second**. Large, but spread across many background programs.

**Feed cache size:** keep the latest 500 post ids per user. Each id is 8 **bytes** (a byte holds about one letter).

| Step | Sum | Result |
|---|---|---|
| total | 300 million × 500 ids × 8 bytes | 1,200,000,000,000 bytes = **1.2 TB** (terabytes, trillions of bytes) |

Too big for one machine's memory, so it's split across many **Redis** servers (Redis is a popular, very fast in-memory store), by user id.

**The celebrity problem in one line:** one account with 50 million followers, at 100,000 inserts per second, needs 50,000,000 ÷ 100,000 = **500 seconds: over 8 minutes**, for **one** post. ⏳ Hold on to that number.`,words:["peak","byte","TB","Redis"],quiz:{q:"A celebrity with 20 million followers posts. At 100,000 inserts per second, how long does pure push take?",options:["20 seconds","2 seconds","200 seconds"],answer:2,why:"20,000,000 ÷ 100,000 = 200 seconds, over three minutes for one post, during which the workers are busy and everyone else's posts wait."}},{emoji:"📜",title:"Step 3: the API",explain:{what:"The API: POST /posts to publish, GET /feed with a cursor and limit to load a page, POST /follow to follow someone.",how:"Each feed response returns a page of posts plus nextCursor, the id of the last post shown; the client sends it back to get the following page.",why:"A tiny API covers every requirement, and using a cursor instead of page numbers keeps scrolling correct while new posts keep arriving."},body:'An **API** is the list of requests a service accepts and what each returns: the menu. 📜 Each request has a type: **GET** fetches something, **POST** creates something.\n\n```text\nPOST /posts      {text, mediaId?}              -> {postId}\nGET  /feed?cursor=<lastPostId>&limit=20        -> {posts: [...], nextCursor}\nPOST /follow     {targetUserId}\n```\n\nLine by line:\n1. **`POST /posts`** publishes a post. It carries the text and, optionally (the `?`), an id for an uploaded image. It returns the new post\'s id.\n2. **`GET /feed`** loads a page of the feed. `limit=20` asks for 20 posts. And instead of a page number, it carries a **cursor**: a bookmark saying "continue after this item", here the id of the last post you saw. The response includes the posts and `nextCursor`, the bookmark for the next page. 🔖\n3. **`POST /follow`** follows someone.\n\nWhy a cursor and not "page 2"? The short version: new posts keep arriving at the top of the feed, which shifts every position down, so "page 2" means something different every second. A bookmark ("older than post 987") doesn\'t move. We\'ll trace exactly how page numbers go wrong later.\n\nThree calls cover every requirement: post, read (with scrolling), follow.',words:["API","GET","POST","cursor"],quiz:{q:"In `GET /feed?cursor=987&limit=20`, what does `cursor=987` mean?",options:["Show page 987","Continue with posts after (older than) post 987","Show 987 posts"],answer:1,why:'A cursor is a bookmark: "carry on from where I stopped, after post 987". The limit says how many to return.'}},{emoji:"🗂️",title:"Step 4: the data model",explain:{what:"The data model: posts and follows tables in the database, a feed cache of post ids per user, a post cache of content per post, and media in object storage behind a CDN.",how:"Tables are sharded across machines; an index on followee_id finds followers fast; post ids include their creation time, so sorting ids sorts by time.",why:"Separating ids (feed cache) from content (post cache) and files (object storage) keeps each part small and fast, and time-ordered ids make merging timelines trivial."},body:`Where does everything live?

\`\`\`text
posts    (post_id, author_id, text, media_key, created_at)    sharded by post_id
follows  (follower_id, followee_id)                            sharded by follower_id, index on followee_id
feed cache (Redis):  feed:<user_id>  ->  [post_id, post_id, ...]   newest first, trimmed to 500
post cache (Redis):  post:<post_id>  ->  {author, text, media_url, created_at}
media: object storage, served through a CDN
\`\`\`

Piece by piece:
- **posts** and **follows** are database **tables** (grids like spreadsheets: one row per post, one row per follow). They're **sharded**: split across many machines, each holding a slice, chosen by the named column.
- The follows table has an **index** on \`followee_id\`: a sorted lookup, like the index at the back of a book, so "who follows Ben?" is fast, even though rows are sliced by follower.
- The **feed cache** holds each user's list of post ids, newest first, trimmed to the latest 500.
- The **post cache** holds each post's actual content, once, keyed by its id.
- **Media** (photos, videos) lives in **object storage**: a cheap, durable service for big files stored under a name, like a warehouse of numbered shelves. It's delivered through a **CDN** (content delivery network): servers around the world holding copies of files close to users. 🌍

**A neat trick:** post ids are generated so they **sort by time**. Each id starts with the time it was created, so a bigger id always means a newer post. That lets a list of ids double as a timeline: sort the ids and you've sorted by time. ⏱️`,words:["table","sharded","index","post cache","object storage","CDN"],quiz:{q:"Why are post ids generated so that they sort by time?",options:["So a bigger id means a newer post, and sorting ids sorts posts by time","To make them shorter","So they're harder to guess"],answer:0,why:"With time-ordered ids, a list of ids is already a timeline. Merging and paginating become simple comparisons of numbers."}},{emoji:"✍️",title:"Step 5a: the write path (push)",explain:{what:"The write path under push: save the post, put a message on a queue, and let background workers add the post id to every follower's feed list.",how:"The post service saves the post and enqueues a message, then replies at once. Workers look up the author's followers and insert the id into each follower's cached list, ignoring duplicates.",why:"Using a queue means the author never waits for fan-out; idempotent workers make repeated messages harmless; the author's app shows the post immediately."},body:`Let's draw publishing a post, using pure push for now.

\`\`\`text
[Ben's app] --> [LB] --> [Post service] --(1) insert--> [Posts DB]
                               |
                               +--(2) "new post 991 by Ben"--> [Queue]
                                                                  |
                                                     [Fan-out workers]
                                                       | (3) who follows Ben?  --> [Follows DB]
                                                       | (4) push 991 onto each follower's list
                                                       v
                                              [Feed cache: feed:ana, feed:cho, ...]
\`\`\`

- **LB** is a **load balancer**: a traffic cop that hands each request to one of several identical servers, sharing the work (the load).
- A **queue** is a waiting line of tasks to be done later, like the ticket rail in a kitchen. 🎫
- **Workers** are background programs that take tasks off the queue and do them.

Step by step:
1. The post service saves post 991 in the posts database.
2. It drops a small message, "new post 991 by Ben", on the queue, and **replies to Ben at once**. Ben doesn't wait for the fan-out.
3. A worker picks up the message and asks "who follows Ben?"
4. It adds 991 to the front of each follower's list in the feed cache.

Why a queue? If the fan-out ran inside Ben's request, he'd sit waiting while thousands (or millions) of inserts ran. 😴

**Ben's own screen:** his app adds his post to his own feed immediately (read-your-writes), so the background delay is invisible to him.

**Workers are idempotent**: doing a task twice has the same effect as once. Queues sometimes deliver a message twice; if the feed list ignores an id it already has, pushing 991 again is harmless. ✅`,words:["load balancer","queue","worker","idempotent"],quiz:{q:"Why does the post service put a message on a queue instead of doing the fan-out itself?",options:["Queues store posts permanently","So Ben gets an immediate reply while workers do the slow fan-out in the background","Because workers are cheaper than databases"],answer:1,why:"Fan-out can mean thousands or millions of inserts. Doing it in the background keeps posting fast; eventual consistency makes the short delay acceptable."}},{emoji:"📖",title:"Step 5b: the read path",explain:{what:"The read path: read the user's id list from the feed cache, hydrate those ids into full posts from the post cache, and load images from a CDN.",how:"Take 20 ids after the cursor, fetch all their contents from the post cache in one batch (falling back to the database on a miss), and return them with the next cursor.",why:"Two fast cache lookups and no database joins is what makes a feed load in milliseconds."},body:`Now loading a feed.

\`\`\`text
[Ana's app] --> [LB] --> [Feed service] --(1) read feed:ana (20 ids after cursor)--> [Feed cache]
                               |
                               +--(2) hydrate ids --> [Post cache] --miss--> [Posts DB]
                               v
                       posts + nextCursor; images load from [CDN] <-- [Object storage]
\`\`\`

Step by step:
1. The feed service reads Ana's list from the feed cache and takes the 20 ids after her cursor: say \`[991, 987, 950, ...]\`.
2. It **hydrates** them. **Hydration** means turning a bare list of ids into full posts (text, author name, image link) by looking each id up, like turning a list of library catalogue numbers into actual books. 📚 It asks the post cache for all 20 in one go. Any **miss** (a post not in the cache) is fetched from the posts database and added to the cache.
3. It returns the 20 posts plus \`nextCursor\`.
4. Ana's app then loads the images directly from the CDN, near her.

Count the work: **two cache lookups** (one list read, one batch of posts). No searching through the database, and no **joins** (a database operation that combines rows from several tables, which is slow at this scale).

That's why a well-built feed feels instant. ⚡

| Step | Where | Roughly how long |
|---|---|---|
| read feed list | feed cache (memory) | under 1 ms |
| hydrate 20 posts | post cache (memory), one batch | about 1 ms |
| images | CDN near the user | in parallel, as she scrolls |`,words:["hydration","miss","join"],quiz:{q:'What does "hydrating" a feed mean?',options:["Deleting old posts","Sending posts to followers","Turning a list of post ids into full posts by looking each one up"],answer:2,why:"The feed cache holds only ids. Hydration fetches the content (text, author, image link) for each id, usually from the post cache."}},{emoji:"📢",title:"Trace: pure push meets a celebrity",explain:{what:"A step-by-step run of pure push when a celebrity with 50 million followers posts.",how:"Ben's post costs 2 inserts; Cleo's costs 50 million inserts, about eight minutes at 100,000 per second, while Ana's feed read stays one lookup.",why:"It shows exactly what breaks: one celebrity post floods the workers and delays everyone else's posts, and much of the work is wasted on inactive followers."},body:`Three users. **Ana** follows Ben and Cleo. **Dev** follows Ben. **Cleo** is a celebrity with 50 million followers.

Ben posts **B1** at 10:00. Cleo posts **C1** at 10:01.

| Event | Work done | feed:ana | feed:dev |
|---|---|---|---|
| start | | [] | [] |
| Ben posts B1 | push B1 to Ana and Dev: **2 inserts** | [B1] | [B1] |
| Cleo posts C1 | push C1 to Ana and 49,999,999 others: **50 million inserts** 😱 | [C1, B1] | [B1] |
| Ana loads her feed | read feed:ana: **1 lookup** | | |

Ana's read is beautiful: one lookup. ✨

But Cleo's single post cost **50 million inserts**. At 100,000 per second, that's 500 seconds, **over eight minutes** of worker time. And it's worse than slow:
- The queue floods. While workers grind through Cleo's 50 million, **everyone else's posts wait in line behind it**. Ben's next post might take minutes to reach Dev. 🐌
- Celebrities post often. Several celebrity posts an hour could keep the workers permanently behind.
- Many of those 50 million followers haven't opened the app in weeks. Their inserts are wasted.

So pure push works beautifully for normal users and falls over for the tiny number of accounts with enormous follower counts.`,words:["celebrity"],quiz:{q:"In pure push, why does a celebrity's post delay Ben's next post?",options:["Because Ben follows Cleo","Because the celebrity's 50 million inserts fill the queue and workers, so Ben's fan-out waits behind them","Because Ben's post is bigger"],answer:1,why:"The workers handle tasks in turn. Minutes of celebrity fan-out sit ahead of Ben's few inserts, so his post reaches followers late too."}},{emoji:"🏚️",title:"Trace: pure pull",explain:{what:"A step-by-step run of pure pull with the same users and posts.",how:"Posting is one insert for everyone, even celebrities; each feed load runs a query for every followee's recent posts and merges them.",why:"It shows pull's flaw: read cost grows with followees and is paid on every load, so the database is overwhelmed at scale, yet pull handles celebrities perfectly."},body:`Same posts, but now **no feed cache**. Posts are only saved; feeds are built when read.

| Event | Work done |
|---|---|
| Ben posts B1 | 1 insert into posts ✅ |
| Cleo posts C1 | 1 insert into posts ✅ (no fan-out at all!) |
| Ana loads her feed | read Ana's 2 followees, query recent posts of each (**2 lookups**), merge, sort |

For Ana, that's cheap: she only follows 2 accounts. And Cleo's post cost just one insert. 🎉

But scale it up:

| Ana follows | Lookups per feed load | × 35,000 loads per second |
|---|---|---|
| 2 | 2 | 70,000 per second |
| 200 | 200 | 7,000,000 per second |
| 2,000 | 2,000 | 70,000,000 per second 🔥 |

Every load pays again. Ana opens the app ten times a day: ten times the same expensive gathering, mostly re-finding the same posts. Meanwhile the database is being asked tens of millions of questions a second. It melts. 🫠

So:
- pure **push** breaks on **authors with huge follower counts**;
- pure **pull** breaks on **readers who follow many accounts**, because every read is expensive.

Notice something useful: pull handled Cleo **perfectly** (one insert), and push handled Ben **perfectly** (two inserts, instant reads). What if we used each one only where it's good? 🤔`,quiz:{q:"Pure pull handled Cleo's post with one insert. What's its problem at scale?",options:["Posts get lost","Celebrities can't post","Every feed load queries every followee, so reads hammer the database"],answer:2,why:"Pull makes writes cheap but pays on every read: hundreds of queries per load, times tens of thousands of loads per second."}},{emoji:"🧩",title:"The hybrid: push for most, pull for celebrities",explain:{what:"The hybrid approach pushes posts from normal authors and pulls posts from celebrities above a follower threshold, merging the two at read time.",how:"Authors under the threshold (say 10,000 followers) are fanned out on write; celebrity posts are only saved. Each feed load reads the precomputed list and merges in recent posts from the few celebrities the user follows.",why:"A celebrity post costs one insert instead of millions, while reads stay fast because they add only a few small, usually cached lookups. Followers still see celebrity posts with low latency."},body:`Here's what real feed systems do. Pick a **threshold**: a cut-off number, say **10,000 followers**.

- Authors **below** it (almost everyone) are **pushed**: fan-out on write, as before.
- Authors **above** it (celebrities) are **not fanned out at all**. Their posts are just saved.
- At read time, take the user's precomputed list and **merge in** recent posts from the few celebrities they follow.

Trace it. Ben has 200 followers (pushed). Cleo has 50 million (pulled).

| Event | Work done | feed:ana |
|---|---|---|
| Ben posts B1 | push to followers: **200 inserts** | [B1] |
| Cleo posts C1 | **1 insert** into posts; no fan-out | [B1] |
| Ana loads feed | read feed:ana → [B1]; Ana follows 1 celebrity, so fetch Cleo's recent posts → [C1]; merge by time | returns **[C1, B1]** ✅ |

The costs now:
- Cleo's post: **one insert** instead of 50 million. 🎉
- Ana's read: one list read **plus one small query per celebrity she follows**, usually just a handful.
- And those celebrity posts are themselves heavily cached, because millions of people read them, so those small lookups are usually found in a cache.

**Do Cleo's followers still see her post quickly?** Yes: the merge happens at read time, so the moment Cleo posts, the next feed load includes it. Low latency for everyone.

A normal author with 300 followers? Below the threshold, so hybrid pushes **exactly like** pure push: 300 inserts. Hybrid only changes behaviour for the few accounts above the threshold.

Saying this, with the threshold idea, is **the strongest answer** to the celebrity question. 💪`,words:["threshold","hybrid"],quiz:{q:"Using the hybrid, a user follows 3 celebrities and 400 normal accounts. Roughly how many lookups to load their feed?",options:["About 403","About 5: one list read, 3 celebrity lookups, one batch to hydrate","Exactly 1"],answer:1,why:"The 400 normal accounts were already pushed into the list. Add 3 small celebrity lookups and one batched hydration: about five, independent of the 400."}},{emoji:"🐍",title:"The merge in code",explain:{what:"A Python function that merges a user's pushed feed with their celebrities' recent posts, sorts newest first, applies the cursor and returns one page.",how:"Copy the pushed list, add each followed celebrity's recent ids, de-duplicate and sort descending, drop anything not older than the cursor, take the first page, and use its last id as the next cursor.",why:"It's the whole hybrid read in ten lines, and it only works so simply because post ids sort by time."},body:"Here's the read-time merge in **Python** (a programming language that reads almost like English).\n\n```python\ndef load_feed(user, feed_cache, celebs_followed, recent_posts, limit=20, cursor=None):\n    candidates = list(feed_cache.get(user, []))\n    for celeb in celebs_followed.get(user, []):\n        candidates.extend(recent_posts.get(celeb, []))\n    candidates = sorted(set(candidates), reverse=True)\n    if cursor is not None:\n        candidates = [pid for pid in candidates if pid < cursor]\n    page = candidates[:limit]\n    next_cursor = page[-1] if page else None\n    return page, next_cursor\n```\n\nLine by line:\n- `def load_feed(...)`: `def` starts a **function**, a named reusable recipe. Its inputs: the user; `feed_cache`, `celebs_followed` and `recent_posts`, each a **dictionary** (a lookup table from a key, like a user name, to a value, like a list); a page size `limit` (20 unless told otherwise); and an optional `cursor`. **`None`** means \"nothing given\".\n- `feed_cache.get(user, [])` looks up the user's pushed list, or gives an empty list `[]` if there isn't one. `list(...)` makes a **copy**, so we don't change the cache itself.\n- `for celeb in ...:` is a **for loop**: repeat the next line once for each celebrity this user follows. `.extend(...)` adds that celebrity's recent post ids onto our list. This is the **pull** half.\n- `set(...)` removes duplicates; `sorted(..., reverse=True)` sorts biggest first. Because ids are time-ordered, **biggest = newest**.\n- `if cursor is not None:` if a bookmark was given, keep only ids **smaller** (older) than it.\n- `candidates[:limit]` takes the first `limit` items: the page. (`[:20]` means \"from the start, up to 20 items\".)\n- `page[-1]` is the **last** item on the page: that becomes `next_cursor`. If the page is empty, there's no next page, so `None`.\n- `return` hands back both the page and the next cursor.",words:["Python","function","def","dictionary","None","for loop","set","sorted","if","return"],quiz:{q:"Why does `sorted(..., reverse=True)` put the newest posts first?",options:["Because reverse means alphabetical","Because post ids are time-ordered, so the biggest id is the newest post","Because sets are always sorted"],answer:1,why:"Time-ordered ids mean a bigger id is a newer post. Sorting biggest first therefore sorts newest first."}},{emoji:"🧪",title:"Run it: two pages of Ana's feed",explain:{what:"A worked run of load_feed on a small example: two pages of a merged feed.",how:"Merge [104, 101, 95] with Cleo's [103, 98], sort to [104, 103, 101, 98, 95], take 3 for page one (cursor 101), then everything older than 101 for page two.",why:"Tracing small data by hand proves the merge and cursor logic and is exactly the working an interviewer wants to see."},body:`Let's feed the function real data and trace it. Ana's pushed list holds posts 104, 101 and 95. She follows one celebrity, Cleo, whose recent posts are 103 and 98. Pages hold 3 posts.

\`\`\`python
feed_cache = {"ana": [104, 101, 95]}
celebs_followed = {"ana": ["cleo"]}
recent_posts = {"cleo": [103, 98]}

print(load_feed("ana", feed_cache, celebs_followed, recent_posts, limit=3))
print(load_feed("ana", feed_cache, celebs_followed, recent_posts, limit=3, cursor=101))
\`\`\`

**First call (no cursor):**

| Step | candidates |
|---|---|
| copy pushed list | [104, 101, 95] |
| add Cleo's posts | [104, 101, 95, 103, 98] |
| de-duplicate, sort newest first | [104, 103, 101, 98, 95] |
| no cursor, so keep all | [104, 103, 101, 98, 95] |
| first 3 = page | **[104, 103, 101]**, next cursor **101** |

It prints \`([104, 103, 101], 101)\`. Cleo's post 103 slots neatly between Ana's friends' posts by time. 🧩

**Second call (cursor = 101):** same merged list, then keep only ids **smaller than 101**: [98, 95]. Page: **[98, 95]**, next cursor **95**. It prints \`([98, 95], 95)\`.

So Ana scrolled through all five posts, in time order, mixing pushed and pulled posts, with no repeats and no gaps. ✅

Notice that a page of 2 (fewer than the limit of 3) tells the app it's reached the end of what's available right now.`,quiz:{q:"In the second call, why does post 101 not appear again?",options:["The cursor keeps only ids smaller than 101, so 101 itself is excluded","It was deleted","Celebrity posts come last"],answer:0,why:"The filter keeps pid < cursor. 101 is not smaller than 101, so it's skipped, and the page starts right after the last post Ana saw."}},{emoji:"🔖",title:"Pagination: why a cursor beats page numbers",explain:{what:"Pagination returns a long list in pages. Page numbers count positions; a cursor marks the last item seen.",how:`With page numbers, "skip 3" shifts when new posts arrive at the top. With a cursor, the next request asks for posts older than the last one seen, which doesn't change.`,why:"Feeds get new posts constantly, so page numbers show duplicates or skip posts; a cursor (last seen id or time) stays stable."},body:`**Pagination** means returning a long list in pages: 20 at a time as you scroll. The obvious way is **page numbers**: "page 2 = skip the first 20". Here's how that breaks.

Ana's feed holds P10 (newest) down to P1. Pages hold 3 posts. With page numbers (skip 3 × page posts):

| Action | Feed at that moment | Result |
|---|---|---|
| load page 1 | P10, P9, P8, P7, ... P1 | P10, P9, P8 |
| a new post P11 arrives | P11, P10, P9, P8, ... P1 | |
| load page 2 (skip 3) | skip P11, P10, P9; then P8, P7, P6 | P8, P7, P6: **P8 shown twice!** 😵 |

The new post pushed everything down one position, so "skip 3" now skips a different set. On a busy feed, posts arrive constantly: users see repeats, or (if posts are deleted) miss posts entirely.

**With a cursor:**

| Action | Request | Result |
|---|---|---|
| load page 1 | no cursor | P10, P9, P8; cursor = **P8** |
| P11 arrives | | |
| load page 2 | "posts older than P8" | **P7, P6, P5** ✅ |

No matter how many new posts arrive at the top, "older than P8" means exactly the same thing. **A cursor is a stable bookmark; positions are not.** 🔖

It's like reading a book while someone keeps inserting pages at the front. "Page 40" keeps changing; "the page after the one with the coffee stain" doesn't. ☕`,words:["pagination","page numbers"],quiz:{q:"You load page 1 (P10, P9, P8) of a page-number feed. Two new posts arrive. What does page 2 show?",options:["P7, P6, P5","P9, P8, P7, repeating two posts","P11, P12, P10"],answer:1,why:"Two new posts push everything down two places. Skipping 3 now skips P12, P11, P10, so page 2 starts at P9: P9 and P8 repeat."}},{emoji:"🪶",title:"Why the feed holds only ids",explain:{what:"The feed cache stores only post ids; content lives once in the post cache, and media in object storage behind a CDN.",how:"On read, ids are hydrated into posts from the shared post cache; images are fetched from the CDN using the media key.",why:"Ids keep each user's feed tiny (4 KB), one copy of each post serves every follower, edits touch one place instead of millions, and large files never travel through the feed."},body:`Our feed cache stores **post ids only**, not the posts themselves. Four reasons:

**1. Small.** An id is 8 bytes. A full post with text is hundreds of bytes.

| Stored per user | Sum | Size |
|---|---|---|
| 500 ids | 500 × 8 bytes | 4,000 bytes = **4 KB** (kilobytes, thousands of bytes) |
| 500 full posts at ~500 bytes | 500 × 500 bytes | 250,000 bytes = 250 KB |

4 KB × 300 million users is what makes the 1.2 TB cache feasible. Full posts would be about **60 times** bigger. 🐘

**2. Shared content.** Each post's content is stored **once**, in the post cache, and hydrated on read. Cleo's post, read by ten million followers, has one cached copy, not ten million.

**3. Edits are cheap.** Ben fixes a typo. With ids: update **one** entry in the post cache and the database. Every follower sees the fix on their next load. ✏️ If feeds held full copies, the edit would mean rewriting the post in **every follower's feed**, potentially millions of writes.

**4. No big files.** Photos and videos live in object storage, served through a CDN. Posts hold only the media's name (its key). So the feed never carries large files; the app fetches images from the CDN near the user.

Isn't hydration an extra step? Yes, but it's one fast, batched cache read. The saving from skipping it is tiny; the costs of avoiding it are huge.`,words:["KB"],quiz:{q:"Ben edits a post that 2 million followers have in their feeds. With an id-only feed, how many places must change?",options:["2 million feed lists","None, edits are impossible","One entry in the post cache (and the database)"],answer:2,why:"Feeds hold only the id, which doesn't change. Updating the single stored copy of the content updates it for everyone."}},{emoji:"🧯",title:"Bottlenecks and trade-offs",explain:{what:"The remaining weak spots: losing the feed cache, wasted work on inactive users, ranking, and consistency.",how:"Replicate Redis and rebuild lost feeds by pulling; skip fan-out to inactive users and pull when they return; rank by scoring candidates at read time; show authors their own posts locally.",why:"Each fix reuses the same building blocks (push, pull, merge), and naming them shows the design survives failures and new features."},body:`**Cache failure.** The feed cache lives in memory; machines die. Fixes: keep a **replica** (a copy on another machine) of each Redis server. And if a user's feed list is lost anyway, **rebuild it by pulling once**, then resume pushing. Pull is the safety net. 🕸️

**Inactive users.** Pushing to people who haven't opened the app in 30 days wastes inserts. Fix: **skip fan-out for inactive users**, and build their feed by pulling when they come back. One slow load after a month away is fine.

**Ranking.** Chronological is the baseline. A ranked feed keeps **more candidates than one page** (say 500) and scores each at read time: how recent, how close you are to the author, how much engagement it's getting. Then it shows the top 20. The architecture **barely changes**: same push, pull and merge; one scoring step before the page is cut. Mention it; don't build it unless asked.

**Consistency.** The feed is **eventually consistent** by design: followers may see a post a few seconds late. The author sees their own post immediately because their app adds it locally.

| Problem | Fix |
|---|---|
| Redis server dies | replica takes over; rebuild lost feeds by pulling |
| wasted pushes to inactive users | skip them; pull when they return |
| celebrity posts | hybrid: pull above the threshold |
| ranking wanted | score candidates at read time |
| author can't see own post | app shows it locally (read-your-writes) |`,words:["replica"],quiz:{q:"A user's feed list is lost when a cache server dies. What's the simplest recovery?",options:["Delete their account","Rebuild it once by pulling from their followees, then resume pushing","Wait for every followee to post again"],answer:1,why:"Pull can always rebuild a feed from scratch. Do it once for that user, then normal push keeps it up to date."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Drawing one combined path.** The write path and read path have different loads and different fixes. Fix: draw two separate flows.
2. **Choosing pure push without the celebrity case.** It's the follow-up every interviewer asks. Fix: bring up the threshold and the hybrid yourself, with the 8-minute number.
3. **Storing full posts in each feed.** Wastes memory and makes edits impossible to apply. Fix: store ids, hydrate on read.
4. **Page numbers.** They feel natural from websites, but new posts shift every position. Fix: use a cursor (last seen id or time).
5. **Doing fan-out inside the request.** Ben would wait while millions of inserts run. Fix: a queue and background workers.
6. **Putting images in the database.** Databases are for small structured data. Fix: object storage plus a CDN.
7. **Forgetting the author.** Eventual consistency is fine for followers, but the author expects to see their post instantly. Fix: show it locally (read-your-writes).`,quiz:{q:"A candidate's design pushes every post to all followers and stops there. What will the interviewer ask next?",options:['"What happens when a celebrity with 50 million followers posts?"',`"Why didn't you use page numbers?"`,'"Why not store images in the database?"'],answer:0,why:"Pure push's weakness is huge follower counts. Raising the hybrid and threshold before being asked is the strongest move."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**The winning shape:** draw the **write path** and **read path** as two flows, then say the word **"fan-out"** and present **push, pull and hybrid**, with the celebrity example and rough numbers. That one deep dive, done well, carries the whole interview. 🎯

**Lines to say out loud:**
> *"Push does the work at write time: each post id is inserted into every follower's cached feed, so loading a feed is one lookup, O(1). Pull does the work at read time, one query per followee, on every load."*
> *"A celebrity with 50 million followers would cost 50 million inserts, about eight minutes at 100,000 a second. So I'd use a hybrid: push for authors under a threshold, pull for celebrities, merged at read time."*
> *"Feeds hold post ids only; content is hydrated from a shared post cache, and media comes from object storage via a CDN."*

**Follow-ups to expect:**

| They ask | You answer |
|---|---|
| "What happens when a celebrity posts?" | hybrid: no fan-out, merge at read time |
| "A user follows 5,000 accounts; is pull ever OK?" | only for the few celebrities; normal accounts are pushed |
| "How do you paginate?" | a cursor, because new posts shift page numbers |
| "What if the feed cache dies?" | replicas; rebuild a lost feed by pulling once |
| "How would ranking change this?" | score more candidates at read time; architecture barely changes |`,quiz:{q:"Which one-liner best explains why push makes feeds feel instant?",options:[`"Push builds each follower's feed when posts are written, so a feed load is a single lookup."`,'"Push uses a faster database."','"Push skips celebrities."'],answer:0,why:"Push moves the work to write time. By the time someone opens the app, their feed is already assembled: one O(1) lookup."}},{emoji:"🏁",title:"Recap: your feed, start to finish",body:`You can now design a news feed:

- 🛤️ Draw the **write path** (post → queue → fan-out workers) and the **read path** (feed cache → hydration) **separately**.
- 📮 **Push (fan-out on write)** inserts each post id into every follower's feed at post time: **one lookup per feed load, O(1)**, so feeds feel instant. But cost grows with follower count, and work is wasted on inactive users.
- 🚶 **Pull (fan-out on read)** gathers from every followee at read time: cheap posts, but **O(n) in followees on every load**.
- 📢 A 50-million-follower celebrity under pure push = **50 million inserts, about 8 minutes**, flooding the workers.
- 🧩 **Hybrid:** push for normal authors, **pull for celebrities above a threshold**, **merge at read time**. Followers still see celebrity posts quickly because the merge is a small query.
- 🔖 **Cursor, not page numbers**: new posts shift positions; "older than the last one I saw" is stable.
- 🪶 **Feeds hold post ids only**: tiny lists, content hydrated from a shared **post cache**, media from **object storage via a CDN**, and an edit never rewrites millions of feeds.

Next up: the **✅ Check** step. You'll explain three of these out loud. You've got this! 🎉`,quiz:{q:"Last one! In the hybrid, what happens when a celebrity posts?",options:["50 million inserts, as in pure push","One insert; their posts are merged into followers' feeds at read time","The post is hidden from followers"],answer:1,why:"Celebrities above the threshold aren't fanned out. Their posts are pulled and merged when followers load their feeds."}}],glossary:[{term:"news feed",meaning:"The scrolling list of recent posts from the people you follow, newest first."},{term:"client",meaning:"The app on someone's phone, or a website in their browser: the part that asks for things."},{term:"request",meaning:'A message a client sends to a server asking for something, like "show my feed".'},{term:"server",meaning:"A computer, or the program on it, that receives requests and sends back answers."},{term:"response",meaning:"The answer a server sends back after a request."},{term:"database",meaning:"A program that stores data permanently and lets you look it up and change it later."},{term:"follower",meaning:"Someone who follows you and so receives your posts. If Ana follows Ben, Ana is Ben's follower."},{term:"followee",meaning:"Someone you follow, whose posts you read. If Ana follows Ben, Ben is Ana's followee."},{term:"post id",meaning:"A unique number that names one post."},{term:"feed",meaning:"The ordered list of posts one user sees, newest first."},{term:"write path",meaning:"The route through the system when someone saves something new, here publishing a post."},{term:"read path",meaning:"The route through the system when someone fetches data, here loading a feed."},{term:"latency",meaning:"How long one request takes, from asking to getting the answer."},{term:"fan-out",meaning:"Delivering one thing to many places, or gathering from many places into one."},{term:"fan-out on read",meaning:"Building a feed when it's requested, by gathering recent posts from everyone the user follows. Also called pull."},{term:"pull",meaning:"Another name for fan-out on read: gather posts at read time."},{term:"query",meaning:"A request to a database asking for some data."},{term:"merge",meaning:"Combine several ordered lists into one ordered list, such as posts from many people sorted by time."},{term:"Big-O",meaning:"A way of describing how the amount of work grows as the input grows, written like O(1) or O(n)."},{term:"O(n)",meaning:"Work that grows in step with n: twice as many followees, twice as many lookups."},{term:"fan-out on write",meaning:"Delivering each new post id into every follower's ready-made feed when the post is written. Also called push."},{term:"push",meaning:"Another name for fan-out on write: deliver posts at write time."},{term:"precomputed feed",meaning:"A feed list built ahead of time, so loading it needs no gathering."},{term:"cache",meaning:"A very fast store of data kept in memory, so it can be read without a slow trip to the database."},{term:"O(1)",meaning:"A fixed amount of work regardless of size, like reading one ready-made list."},{term:"requirements",meaning:"The agreed list of what the system must do and how well."},{term:"chronological",meaning:"In time order, newest first for a feed."},{term:"ranked",meaning:"Ordered by a score (closeness, popularity, recency) rather than purely by time."},{term:"millisecond",meaning:"A thousandth of a second, written ms."},{term:"highly available",meaning:"Almost never down: the service answers nearly all the time."},{term:"eventual consistency",meaning:"Copies of data may be briefly out of date, but they all catch up soon. Fine for feeds."},{term:"read-your-writes",meaning:"A promise that the person who made a change always sees it straight away."},{term:"peak",meaning:"The busiest moment of the day, usually 2 to 5 times the average traffic."},{term:"byte",meaning:"A tiny unit of data, enough to store about one letter."},{term:"TB",meaning:"Terabyte: about a trillion bytes."},{term:"Redis",meaning:"A popular, very fast program that keeps data in memory, often used as a cache."},{term:"API",meaning:"The list of requests a service accepts and what each one returns, like a menu."},{term:"GET",meaning:"The type of web request that fetches something without changing it."},{term:"POST",meaning:"The type of web request that creates something new."},{term:"cursor",meaning:'A bookmark sent with a request meaning "continue after this item", such as the id of the last post seen.'},{term:"table",meaning:"A grid of data in a database, like a spreadsheet: one row per item."},{term:"sharded",meaning:"Split across several machines, each holding one slice of the data."},{term:"index",meaning:"A sorted lookup kept by a database, like the index at the back of a book, so rows can be found fast."},{term:"post cache",meaning:"A cache holding each post's content once, looked up by post id."},{term:"object storage",meaning:"A cheap, durable service for big files like photos and videos, stored under a name."},{term:"CDN",meaning:"Content delivery network: servers around the world holding copies of files close to users."},{term:"load balancer",meaning:"A traffic cop that hands each request to one of several identical servers, sharing the load."},{term:"queue",meaning:"A waiting line of tasks to be done later, in order."},{term:"worker",meaning:"A background program that takes tasks off a queue and does them."},{term:"idempotent",meaning:"Doing it twice has the same effect as doing it once."},{term:"hydration",meaning:"Turning a list of ids into full items (text, author, image link) by looking each one up."},{term:"miss",meaning:"When the data you want isn't in the cache, so you must fetch it from the slower database."},{term:"join",meaning:"A database operation that combines rows from several tables. Slow when done on huge amounts of data."},{term:"celebrity",meaning:"Here: an account with a huge number of followers, above the hybrid threshold."},{term:"threshold",meaning:"A cut-off number. Authors above the follower threshold are pulled instead of pushed."},{term:"hybrid",meaning:"Mixing two approaches: push for normal authors, pull for celebrities."},{term:"Python",meaning:"A programming language (words and rules for instructing a computer) that reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back a result."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"dictionary",meaning:'A Python lookup table from keys to values, like {"ana": [104, 101]}. .get(key, default) looks one up safely.'},{term:"None",meaning:`Python's value meaning "nothing" or "not given".`},{term:"for loop",meaning:"Code that repeats the indented lines once for each item in a list."},{term:"set",meaning:"A Python collection that keeps only one copy of each item, so it removes duplicates."},{term:"sorted",meaning:"A Python tool that returns the items in order; reverse=True puts the biggest first."},{term:"if",meaning:'The Python word for "only do this when the condition is true".'},{term:"return",meaning:"Inside a function, hands results back and stops the function."},{term:"pagination",meaning:"Returning a long list in pages, a few items at a time."},{term:"page numbers",meaning:`Pagination by position: page 2 means "skip the first page's worth". Breaks when new items arrive.`},{term:"KB",meaning:"Kilobyte: about a thousand bytes."},{term:"replica",meaning:"A copy of data on another machine, ready to take over if the original fails."}]};export{e as default};
