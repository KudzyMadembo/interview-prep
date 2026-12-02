const e={id:"sdlc-worked-lesson",unitId:"sdlc",order:1,title:"Take a feature from requirement to production",summary:"Software at a company goes through a lifecycle: a requirement is written down, code is built and tested, reviewed, checked automatically, released carefully and watched in production. This lesson follows one feature, a password reset link, through every stage: writing a testable acceptance criterion first, testing at the unit, integration and end-to-end levels, and releasing in stages with a rollback trigger agreed in advance. It also explains why database changes need their own plan, since old and new code run side by side during a release.",keyPoints:["A testable acceptance criterion states observable behaviour with concrete values, such as 'the reset token expires 15 minutes after creation and works exactly once'.","Write criteria before coding: they define done, give you the test cases, and expose questions such as what happens at exactly 15 minutes.","Unit tests check logic alone with no database; integration tests check the code with a real or test database; end-to-end tests drive the whole flow through a browser.","Keep end-to-end tests few because they are slow, flaky and hard to debug; push detail down to faster unit and integration tests.","Release in stages (for example 1 percent, then 10, then everyone) to limit the blast radius, watching error rate and latency.","Agree the rollback trigger before release so nobody argues about whether a problem is 'bad enough' under pressure.","Database changes need a compatibility plan: add a new column as optional first, fill it, and only make it required once no old code is running."],body:"",resources:[],video:{youtubeId:"SaCYkPD4_K0",title:"Software Development Life Cycle: Explained",channel:"AltexSoft"},check:[{q:"Explain what makes an acceptance criterion testable, using the password-reset token example, and why you write it before implementing.",rubric:["A testable criterion states an observable behaviour with concrete values: the token expires after 15 minutes and can be used exactly once.","Writing it first defines 'done' and gives you the test cases before code shapes your thinking.","It exposes ambiguity early, such as what happens on a second use or at exactly 15 minutes.","Each criterion maps to tests at some level: unit, integration or end-to-end."]},{q:"For the same feature, say what you would test at the unit, integration and end-to-end levels, and why you would not test everything end to end.",rubric:["Unit: token generation, expiry calculation and single-use logic in isolation with no database.","Integration: storing, looking up and expiring tokens against a real or test database.","End to end: the full browser flow from requesting a reset to setting a new password.","End-to-end tests are slow, flaky and hard to debug, so keep them few and push detail down to faster levels."]},{q:"Why release in stages with error rate and latency tracked, and why should the rollback trigger be agreed before the release rather than after?",rubric:["A staged rollout limits the blast radius so a bad change affects a small share of users first.","Error rates and latency are the signals that show a regression before users report it.","Agreeing the rollback threshold in advance removes the temptation to argue about whether a problem is 'bad enough' under pressure.","Database migrations need a separate compatibility plan because old and new code may run side by side during a rollout."]}],bites:[{emoji:"🍝",title:"A new dish on a busy Saturday",body:`Picture a restaurant adding a new pasta dish. Nobody cooks it for the very first time on a packed Saturday night. 🍝

First, someone writes down exactly what the dish should be: *"a 300 gram portion, served hot, with no nuts"*. The chef tastes the sauce on its own, then the whole plate, then serves it to the staff. It goes on the menu as a special for a few tables first. If diners send it back, it comes off the menu that same night.

Each step catches a **different kind of problem** before it reaches lots of customers.

Companies that make **software** (the programs and apps that run on computers and phones) do exactly the same thing with every new **feature** (one thing the software lets people do, like "reset your password"). The name for the whole journey, from idea to live product, is the **software development lifecycle**, or **SDLC** for short.

Interviewers ask new graduates about it in two ways:
- **directly**: *"What are the phases of the SDLC?"*, *"How do you test your code?"*
- **indirectly**, while digging into your projects: *"How did you get this into users' hands?"*

A candidate who can walk **one feature** through every stage, giving a reason for each, sounds like someone who has already worked on a team.

**In this lesson you'll follow one real feature, a "forgot your password?" link, and learn:**
- how to write a goal so precise a computer could check it,
- what to test at three different levels, and why not to test everything the same way,
- what teammates and robots check before code goes live,
- how to release carefully to a few users first, with an "undo" rule agreed in advance,
- and why changing a database needs its own special plan.

Every word gets explained the first time it shows up. Let's cook! 👩‍🍳`,words:["software","feature","SDLC"],quiz:{q:"In the restaurant story, why does the new dish go to only a few tables first?",options:["So that if something is wrong, only a few diners are affected","Because the chef is too slow to cook more","Because specials are always cheaper"],answer:0,why:"Starting small means a problem hurts a few tables, not the whole room. Software teams release new features the same way, for the same reason."}},{emoji:"🗺️",title:"The map: every stage of the journey",explain:{what:"The software development lifecycle (SDLC) is the series of stages every change goes through: requirements, design, build, test, review, automated checks, release, and monitoring once live.",how:"A change moves from stage to stage like a dish moving from recipe card to kitchen to table. Each stage asks one question (what should it do? does it work? is it safe to release?) and only passes the change on when the answer is yes.",why:"Each stage catches a different kind of mistake, and catching a mistake early is far cheaper than catching it after thousands of users have hit it. Knowing the stages lets you explain how real teams ship safely."},body:`Before zooming in, here's the whole map. Every change to a company's software travels through roughly these stages:

| Stage | Question it answers | Restaurant version |
|---|---|---|
| 1. Requirements | What exactly should it do? | Write down the dish |
| 2. Design | How will we build it? | Plan the recipe |
| 3. Build | Write the **code** | Cook it |
| 4. Test | Does it do what we wrote down? | Taste the sauce, then the plate |
| 5. Review | Does a teammate spot a problem? | Head chef tastes it |
| 6. Automated checks | Do the robots agree? | The health inspector's checklist |
| 7. Release | Let real users have it, carefully | A special for a few tables |
| 8. Monitoring | Is it still healthy once live? | Watch for plates sent back |

**Code** is the set of written instructions that makes a computer do something. People who write it are called **engineers** (or developers).

A **requirement** is a statement of what the software must do. Teams often write it as a **user story**, a sentence from the user's point of view:

> *"As a user who forgot my password, I want a reset link by email so that I can get back into my account."*

The live system that real customers use is called **production** ("prod" for short). Everything before production is practice.

Notice stage 8. **Getting code live is not the finish line.** Interviewers like asking *"why is deployment not the final step?"* (**Deployment** means putting new code onto the computers that run the live system.) The answer: once real people use it, you must keep watching that it works, because some problems only show up with real users.`,words:["code","engineer","requirement","user story","production","monitoring","deployment"],quiz:{q:"A feature has just gone live for every user. What stage comes next?",options:["Nothing: the job is done","Requirements for the same feature again","Monitoring: watching that it stays healthy"],answer:2,why:`Going live is not the end. Monitoring watches the live system, because some problems only appear when real users arrive. Saying "it's done once it's live" is exactly the wrong answer.`}},{emoji:"🔑",title:"Meet our feature: the reset link",explain:{what:"A password reset token is a long random string put inside the emailed reset link. Holding it proves you received the email.",how:"The website creates the token, saves a record of it in its database and emails it to you. When you click the link, the site looks the token up and checks it has not expired or already been used before letting you set a new password.",why:"Whoever has the token can change the password, just like whoever holds a cloakroom ticket gets the coat. So it must be unguessable, it must expire, and it must work only once, otherwise strangers could take over accounts."},body:`Our example feature: you forgot your password, you click **"forgot password?"**, and an email arrives with a link. Click it, choose a new password, done.

How does the website know the person clicking the link really received the email? In computing, a **token** is a small piece of data that proves you are allowed to do something. The link contains a **password reset token**: a long, random jumble of letters and digits, like \`Xq3v9_Lk...\`, about 43 characters long. Computer people call a piece of text a **string** (a "string" of characters, like beads on a necklace).

The token works like a **one-time cloakroom ticket**. 🎟️ Whoever holds the ticket gets the coat, no questions asked. So:

- **It must be impossible to guess.** If tokens were short or predictable, a stranger could make one up and take over your account.
- **It must expire.** The **expiry** is the moment after which it stops working. A link sitting in an old email for months is a risk.
- **It must not be reusable.** Once used, a ticket is torn up. If a token worked twice, anyone who later found the email could reset the password again.

The website keeps a record of each token it hands out in its **database**: an organised store of information that the software can save to and look things up in, rather like a giant, very fast filing cabinet. When you click the link, the site looks the token up there and decides whether to let you in.

That's the whole feature. Small, but it touches security, timing, email, a web page and a database, which makes it a perfect tour of the lifecycle.`,words:["token","password reset token","string","expiry","database"],quiz:{q:"Why must a reset token stop working after it has been used once?",options:["To save space in the database","Because anyone who later finds the old email could use it to change the password again","Because the email would otherwise be sent twice"],answer:1,why:"The token is like a cloakroom ticket: whoever holds it gets in. Tearing it up after one use protects you if someone finds the email later. Saving space is not the reason."}},{emoji:"🎯",title:"Vague goals vs testable goals",explain:{what:"An acceptance criterion is one specific, checkable condition a feature must meet to count as done. It is testable when it states observable behaviour with concrete values.",how:'You replace fuzzy words ("secure", "fast", "soon") with things you can see happen and numbers you can measure ("expires after 15 minutes", "works exactly once"). Then you can write down steps and the result each one should give.',why:'A goal nobody can check can never be finished or proven. A testable criterion gives a clear yes or no, so the whole team agrees what "done" means.'},body:`Here's a requirement someone might scribble down:

> *"Reset tokens should be secure and expire."*

Sounds sensible. But try to **check** it. Secure how? Expire when? After a minute? A year? Nobody can say whether it has been met, so nobody can ever say the work is finished.

A team turns this into an **acceptance criterion**: one specific condition the feature must meet to count as done (plural: *criteria*). A good one is **testable**, meaning someone could run a check and get a clear yes or no. The recipe for testable is:

1. **Observable behaviour**: something you can actually see happen from the outside (the link works, or it shows an error).
2. **Concrete values**: real numbers instead of fuzzy words.

> *"A reset token expires 15 minutes after it is created, and it can be used exactly once."*

Now you can check it like a science experiment:

| Step | Do this | Expected result |
|---|---|---|
| 1 | Create a token, wait 14 minutes, use it | Works ✅ |
| 2 | Use the same token again | Refused ❌ (already used) |
| 3 | Create a new token, wait 16 minutes, use it | Refused ❌ (expired) |

Three clear yes/no answers. That's what "testable" means.

The same trick works for anything. *"The search page should be fast"* becomes *"for up to 100,000 products, 95 percent of searches return results within 300 milliseconds"* (a millisecond is one thousandth of a second).`,words:["acceptance criterion","testable","observable behaviour","millisecond"],quiz:{q:"Which of these is a testable acceptance criterion?",options:['"The reset link should be safe."','"Tokens should expire fairly quickly."','"A token stops working 15 minutes after it is created and works only once."'],answer:2,why:'Only the third gives observable behaviour (works or refused) with concrete values (15 minutes, once). "Fairly quickly" sounds close, but nobody can check "fairly".'}},{emoji:"✍️",title:"Why write the goal before the code",explain:{what:"Writing acceptance criteria first means agreeing the precise goal before anyone writes code.",how:'You write the criterion, then list the questions it raises (edge cases like "exactly 15 minutes"), answer them with the team, and turn each answer into a test case. Only then do you build.',why:"It defines done, keeps your tests honest because they come from the goal rather than from your own code, and surfaces confusing questions while they are cheap to answer instead of during an incident."},body:`You might think: *"I'll just build it, then write down what it does."* Writing criteria **first** beats that for three reasons.

**1. It defines "done".** Without a criterion you stop when the code *feels* finished. With one, you stop when the criterion is met. No guessing.

**2. It gives you the test cases before code shapes your thinking.** A **test case** is one specific situation you check, like "use the token at 14 minutes, expect success". Once you've written the code, you naturally test *what the code does* rather than *what it should do*. It's like marking your own exam after seeing your answers: you'll agree with yourself. Writing tests from the criterion avoids that **bias** (a built-in lean towards one answer).

**3. It exposes ambiguity early.** **Ambiguity** means something could be understood in more than one way. Writing "15 minutes, exactly once" immediately raises questions:

- What happens at **exactly** 15 minutes: still valid, or expired?
- What does the user see if they click the link a second time?
- If someone asks for two resets, does the first token still work?

These tricky situations at the boundaries are called **edge cases**. Answering them now takes a five-minute chat. Discovering them after launch takes an **incident**: an unplanned problem in production that hurts users and pulls people away from other work. 🚒

Our team decides:
- A token is valid only if **fewer than** 15 minutes have passed. So at exactly 15:00 it's expired.
- A used token shows *"this link has already been used"*.
- Asking for a new token cancels all older ones.

Each of these decisions now becomes a test. Next: what kinds of tests?`,words:["test case","bias","ambiguity","edge case","incident"],quiz:{q:'Writing "expires after 15 minutes" first made the team ask what happens at exactly 15:00. What is this an example of?',options:["Exposing ambiguity early, before it becomes an incident","Testing what the code already does","Slowing the project down for no reason"],answer:0,why:"The criterion surfaced an edge case while it was cheap to settle with a quick chat. Testing what the code already does is the bias that writing criteria first is meant to avoid."}},{emoji:"🔬",title:"Level 1: unit tests check the logic alone",explain:{what:"A unit test is an automated check of one small piece of code (a function) on its own, with no database or network.",how:"The test calls the function with chosen inputs, such as a pretend time of 14:59, and compares the answer with what the acceptance criterion says it should be. If they differ, the test fails and tells you.",why:"Because nothing slow is involved, thousands run in seconds and a failure points straight at the faulty logic. That makes unit tests the best place for detailed checks like the exact 15:00 boundary."},body:`An **automated test** is a small extra program that runs your code with chosen inputs and checks the answers automatically. You write it once; a computer can rerun it thousands of times in seconds. 🤖

Tests come at three levels, like the restaurant tasting the **sauce alone**, then the **whole plate**, then **serving it to staff**. Level 1 is the sauce.

A **unit test** checks one small piece of code on its own. That small piece is usually a **function**: a named, reusable chunk of code that takes some inputs and gives back an answer, like a recipe card that says "give me flour and eggs, I'll give you pancakes".

"On its own" means **no database and no network** (the **network** is the connection to other computers, like the internet). Things your code relies on, such as a database, are each called a **dependency**. Unit tests leave every dependency out, which makes them lightning fast: thousands run in a few seconds.

For our reset feature, unit tests check:

| What | Example check |
|---|---|
| Token creation | Is the token long (40+ characters) and random? |
| Expiry calculation | Valid at 14:59? Expired at 15:00? |
| Single use | Is a second use refused? |

**The clever trick: the pretend clock.** ⏰ How do you test a 15-minute expiry without sitting there for 15 minutes? You write the code so it **takes the current time as an input** instead of reading the computer's clock itself. Then the test can simply say *"pretend it's 10:14:59"* and a moment later *"pretend it's 10:15:00"*. Fifteen minutes of waiting becomes a thousandth of a second.`,words:["automated test","unit test","function","network","dependency"],quiz:{q:"How can a unit test check a 15-minute expiry without waiting 15 minutes?",options:["Run the test overnight","Make the code take the current time as an input, so the test can pretend any time it likes","Change the expiry to 1 second during testing"],answer:1,why:'Passing the time in lets the test supply "10:14:59" and then "10:15:00" instantly. Changing the expiry for testing would mean you are no longer testing the real rule.'}},{emoji:"🗄️",title:"Level 2: integration tests add a real database",explain:{what:"An integration test checks your code working together with a real dependency, here a test database.",how:"The test runs your code for real: it saves a token into the test database, reads it back, marks it used, and checks the stored results are right. The test database is thrown away afterwards.",why:"Some bugs live in the joins between pieces, such as a misspelt column name or a time zone mismatch. Unit tests can't see those because they never touch the database; integration tests can."},body:`Level 2 is **the whole plate**: does the sauce actually work with the pasta?

An **integration test** checks your code working together with a real dependency, here a **test database**: a throwaway copy of the database, filled with made-up data, that tests can scribble on safely without touching real customers' information.

Quick picture of a database. It stores information in **tables**, like spreadsheets. Each **row** is one record (one token) and each **column** is one named field:

\`\`\`text
table: reset_tokens
| token_hash  | user_email      | created_at        | used  |
|-------------|-----------------|-------------------|-------|
| 9f2c...     | ana@example.com | 2026-12-01 10:00  | false |
| 41ab...     | ben@example.com | 2026-12-01 10:03  | true  |
\`\`\`

For our feature, integration tests check that:
1. a new token is **stored**,
2. it can be **looked up** again,
3. it gets **marked as used**,
4. asking for a new token **cancels the older ones**,
5. a made-up token that was never stored is **rejected**.

**Why bother, if unit tests already passed?** Because some mistakes only appear when the code meets the real database:
- a **wrong column name** (code says \`created\`, the table says \`created_at\`),
- a missing **constraint**: a rule the database itself enforces, such as "no two rows may have the same token",
- a **time zone** mix-up: the database stores 10:00 London time while the code assumes 10:00 New York time, so tokens expire five hours wrong. 🌍

Unit tests can't see any of these, because they never touch the database. Integration tests are slower (often a fraction of a second each), so you write fewer of them.`,words:["integration test","test database","table","row","column","constraint","time zone"],quiz:{q:"The code saves tokens to a column called `created`, but the real table calls it `created_at`. Which test catches this?",options:["A unit test with no database","An integration test against a test database","Nothing can catch this"],answer:1,why:"Only a test that actually talks to a database will discover the column has a different name. A unit test never touches the database, so it would happily pass."}},{emoji:"🌐",title:"Level 3: end-to-end tests drive the whole thing",explain:{what:"An end-to-end (E2E) test drives the whole system the way a real user would, usually by controlling a real browser.",how:"A script clicks buttons, types into boxes, opens a test inbox and follows the emailed link, then checks the user can log in with the new password.",why:"It is the only level that proves the pieces are connected correctly: the right link in the email, a working button, an email that actually gets sent. Unit and integration tests can all pass while the journey is broken."},body:`Level 3 is **serving the dish to staff**: the full experience, start to finish.

An **end-to-end test** (**E2E test**) uses the system exactly the way a user would. Usually it controls a real **browser**, the app you use to visit websites (like Chrome or Safari), by pretending to click and type.

Our one E2E test does this:

\`\`\`text
1. Open the login page, click "forgot password"
2. Type an email address, press Send
3. Open the email in a test inbox (a fake mailbox only tests use)
4. Click the link inside the email
5. Type a new password, press Save
6. Log in with the new password  ->  expect success
\`\`\`

**What does this catch that the other levels miss?** Problems in **how the pieces connect**:
- the link inside the email points to the wrong web address,
- the "Save" button on the page doesn't actually send anything,
- the email never gets sent at all.

Every unit test and integration test could pass while the real user journey is still broken, because those tests never look at the email or the web page. E2E tests are the only ones that see the whole journey.

So why not write hundreds of them? They come with real costs, and that's the next bite. 👇`,words:["end-to-end test","browser","test inbox"],quiz:{q:"The email's link points to the wrong web address. Which level of test is most likely to catch this?",options:["End-to-end","Unit","Integration"],answer:0,why:"Only the E2E test opens the email and follows the link like a user. Unit and integration tests never look at the email itself."}},{emoji:"🔺",title:"The testing pyramid: why not test everything end to end?",explain:{what:"The testing pyramid is the idea that you want many unit tests, fewer integration tests and very few end-to-end tests.",how:"Put each check at the lowest level that can catch it: logic details in unit tests, database behaviour in integration tests, and only the main user journeys in E2E tests.",why:"E2E tests are slow, flaky and hard to debug. Lower-level tests are fast, reliable and point straight at the problem, so the whole suite stays quick and trustworthy."},body:`If E2E tests check the real user journey, why not test **everything** that way? Because they have three big weaknesses:

1. **Slow.** 🐢 Each one starts a browser and waits for pages and emails: seconds to minutes each.
2. **Flaky.** A **flaky test** sometimes passes and sometimes fails *without any change to the code*, usually because of timing or network delays (the email took 6 seconds instead of 5).
3. **Hard to debug.** A **bug** is a mistake in code that makes it behave wrongly, and to **debug** is to hunt it down and fix it. When an E2E test fails, the bug could be *anywhere*: the page, the email, the database, the network...

Let's count, with example timings: a unit test takes about 0.005 seconds, an E2E test about 30 seconds.

| Number of tests | All unit tests | All E2E tests |
|---|---|---|
| 20 | 0.1 seconds | 10 minutes |
| 1,000 | 5 seconds | about 8 hours |
| 10,000 | 50 seconds | about 3.5 days 🤯 |

So teams follow the **testing pyramid**: lots of fast unit tests at the wide base, fewer integration tests in the middle, and just a few E2E tests at the tip, covering only the main journeys.

\`\`\`text
           /\\         E2E: 1-2 tests, whole browser flow
          /  \\
         /----\\       Integration: ~5 tests, code + test database
        /      \\
       /--------\\     Unit: ~10-20 tests, logic only, milliseconds each
\`\`\`

The rule of thumb: **push every detailed check as low as it can go.** The 14:59-versus-15:00 boundary belongs in a unit test, not in an E2E test that waits 15 real minutes.`,words:["flaky test","bug","debug","testing pyramid"],quiz:{q:"A teammate wants to check the 15:00 expiry boundary with an E2E test. What's the best reply?",options:["Good idea, E2E tests are the most realistic","Check it in a unit test with a pretend clock: fast, reliable and easy to debug","Don't test the boundary at all"],answer:1,why:"Detailed boundary checks belong at the bottom of the pyramid. An E2E test would be slow (it might even wait 15 real minutes), flaky and hard to debug when it fails."}},{emoji:"🐍",title:"Code, part 1: making a token",explain:{what:"`create_token` is a function that makes a new reset token and returns it as a dictionary with three fields: the random value, when it was created, and whether it has been used.",how:"It asks the `secrets` toolbox for 32 unpredictable random bytes, turns them into about 43 link-safe characters, stamps the token with the time it was given, and marks it unused.",why:"Using `secrets` makes the token unguessable, and taking `now` as an input instead of reading the clock is exactly what lets unit tests pretend any time they like."},body:'Let\'s see the token logic in **Python**, a popular programming language (a set of words and rules a computer understands) that reads almost like English.\n\n```python\nimport secrets\nfrom datetime import datetime, timedelta\n\nTOKEN_LIFETIME = timedelta(minutes=15)\n\n\ndef create_token(now):\n    return {"value": secrets.token_urlsafe(32), "created": now, "used": False}\n```\n\nLine by line:\n\n- `import secrets` brings in a ready-made toolbox that comes with Python. **`import`** means *"bring in this toolbox so I can use it"*. The **`secrets`** toolbox makes truly unpredictable random values. Python also has an ordinary `random` toolbox, but its results can be predicted, so it must **never** be used for security tokens.\n- `from datetime import datetime, timedelta` brings in two time tools: **`datetime`** (a moment in time, like 1 Dec 2026 at 10:00) and **`timedelta`** (a length of time, like 15 minutes).\n- `TOKEN_LIFETIME = timedelta(minutes=15)` creates a **variable**: a name that stores a value, like a labelled box. The 15 minutes from our acceptance criterion now lives in **one** named place. Change it here and it changes everywhere.\n- `def create_token(now):` defines a function. **`def`** means *"here comes a new function"*; `now` is its input, the current time, handed in from outside (the pretend-clock trick).\n- **`return`** means *"hand this answer back"*. The answer is a **dictionary**: a set of labelled values in curly brackets, like a little form with three fields:\n  - `"value"`: `secrets.token_urlsafe(32)` makes 32 random **bytes** (a byte is a tiny unit of computer data) and writes them as about 43 characters that are safe to put in a web address,\n  - `"created"`: the time it was made,\n  - `"used"`: **`False`**, because nobody has used it yet. `True` and `False` are Python\'s yes and no values, called **Booleans**.',words:["Python","import","secrets","datetime","timedelta","variable","def","return","dictionary","byte","Boolean"],quiz:{q:"Why does `create_token` take `now` as an input instead of reading the computer's clock itself?",options:["Because Python cannot read the clock","So that tests can hand it any pretend time and check expiry instantly","To make the token longer"],answer:1,why:"Passing the time in is the pretend-clock trick. Python can read the clock, but code that does so inside its logic can only be tested by really waiting."}},{emoji:"⏳",title:"Code, part 2: using a token",explain:{what:"`redeem` is the function that decides what happens when someone clicks a reset link: refuse it as already used, refuse it as expired, or accept it.",how:'It checks the rules in order: first whether the token was already used, then whether 15 minutes or more have passed (using `>=`). If both checks pass, it marks the token used and returns "ok".',why:"Each line is one acceptance criterion turned into code, so every rule is visible and testable. The `>=` records the team's edge-case decision that exactly 15:00 is expired."},body:'Now the function that decides whether a clicked link is allowed:\n\n```python\ndef redeem(token, now):\n    if token["used"]:\n        return "already used"\n    if now - token["created"] >= TOKEN_LIFETIME:\n        return "expired"\n    token["used"] = True\n    return "ok"\n```\n\n"Redeem" means *cash in*, like redeeming a voucher. Line by line:\n\n- `def redeem(token, now):` a function with two inputs: the token being used, and the current time.\n- **`if`** means *"only do the indented line below when this is true"*. `token["used"]` reads the `"used"` field from the token\'s dictionary. If it\'s `True`, the token was already used, so we hand back `"already used"` and stop there.\n- `now - token["created"]` subtracts two times, giving how long ago the token was made. **`>=`** means *"greater than or equal to"*. So this line says: *"if 15 minutes or more have passed, refuse"*.\n- That `>=` is our team\'s decision written in code: **exactly 15:00 counts as expired**. If we\'d written `>` (greater than) instead, a token at exactly 15:00 would still work.\n- `token["used"] = True` flips the token to used, so it can never work again.\n- `return "ok"`: all checks passed; let the user set a new password.\n\n**Order matters.** We check "used" first, then "expired". Let\'s trace three clicks on tokens created at 10:00:\n\n| Click | Time | used? | Time passed | Result |\n|---|---|---|---|---|\n| Token A, 1st | 10:14:59 | no | 14 min 59 s, less than 15 | "ok" (and A becomes used) |\n| Token A, 2nd | 10:15:00 | **yes** | (not checked) | "already used" |\n| Token B, 1st | 10:15:00 | no | 15 min, equal, so `>=` is true | "expired" |',words:["if",">="],quiz:{q:"A token was created at 10:00. Its first-ever click happens at exactly 10:15:00. What does `redeem` return?",options:['"ok"','"already used"','"expired"'],answer:2,why:'It hasn\'t been used, so the first check passes. Then 15 minutes have passed and `15 >= 15` is true, so it\'s "expired". With `>` instead of `>=` it would have said "ok".'}},{emoji:"✅",title:"Code, part 3: the test that checks the rules",explain:{what:"`test_token_rules` is a unit test: a function whose lines each turn one acceptance criterion into an automatic check.",how:"It fixes a pretend start time, creates tokens, calls `redeem` at chosen pretend times, and uses `assert` to insist on the expected answer each time. Silence means every check passed.",why:"Once written, it reruns in milliseconds forever. Anyone who accidentally breaks a rule, like changing `>=` to `>`, finds out at once instead of from an angry user."},body:`Finally, the unit test. Each line is one acceptance criterion:

\`\`\`python
def test_token_rules():
    start = datetime(2026, 12, 1, 10, 0, 0)
    t = create_token(start)
    assert redeem(t, start + timedelta(minutes=14, seconds=59)) == "ok"
    assert redeem(t, start + timedelta(minutes=15)) == "already used"
    t2 = create_token(start)
    assert redeem(t2, start + timedelta(minutes=15)) == "expired"
    assert len(t2["value"]) >= 40


test_token_rules()
\`\`\`

- \`start = datetime(2026, 12, 1, 10, 0, 0)\` is our pretend clock: 1 December 2026 at 10:00:00 exactly.
- \`t = create_token(start)\` makes a token "at" 10:00.
- **\`assert\`** means *"this must be true; if it isn't, stop and shout"*. **\`==\`** means *"is equal to"* (one \`=\` stores a value; two \`==\` compare). So line 4 says: *"redeeming at 14 minutes 59 seconds must give ok"*.
- Line 5: the same token again at 15:00 must give "already used" (the single-use rule).
- Lines 6-7: a **fresh** token at exactly 15:00 must give "expired" (the boundary rule).
- Line 8: **\`len\`** gives the length of something, here the number of characters in the token. It must be at least 40, so it can't be guessed.
- \`test_token_rules()\` actually runs the test. If it prints **nothing**, every \`assert\` passed. ✅

Here's the payoff of tests: if someone later "tidies" \`>=\` into \`>\`, line 7 fails immediately, and the mistake never reaches users.

One more real-world detail. A real system saves tokens in a database, ideally storing only a **hash** of each token: a scrambled fingerprint made by a one-way formula. You can check a clicked token against the fingerprint, but you can't turn the fingerprint back into the token. So even if the database leaked, it wouldn't leak working links. 🔐 Checking that storage is the integration tests' job.`,words:["assert","==","len","hash"],quiz:{q:"Someone changes `>=` to `>` in `redeem`. Which assert fails?",options:['The one expecting "ok" at 14:59','The one expecting "expired" for the fresh token at 15:00',"The one checking the token's length"],answer:1,why:'With `>`, 15 minutes is no longer "15 or more", so the fresh token at exactly 15:00 returns "ok" instead of "expired". The 14:59 check still passes because 14:59 is below 15 either way.'}},{emoji:"👀",title:"Pull requests and code review: a second pair of eyes",explain:{what:"A pull request (PR) asks the team to merge your changes into the shared codebase; code review is a teammate reading that PR before it is merged.",how:"You open the PR with a description of what changed, how you tested it and where to look. The reviewer reads the tests, then the code, leaves comments, and you fix the issues before merging.",why:"Tests only check what someone thought to test. A human reviewer spots security problems, secrets in logs, and unhandled situations that no test covered."},body:`The code and tests are written. Before they join the team's shared code, a teammate reads them.

All of a team's code lives in one shared collection called the **codebase**. You don't edit it directly. Instead you open a **pull request** (**PR**): a request saying *"please pull my changes into the shared codebase"*. Teammates can read every changed line and leave comments first. Combining your changes into the shared code is called a **merge**.

A good PR description says three things:
1. **what** the change does,
2. **how** it was tested,
3. **where** to look first.

Then comes **code review**: a teammate reading your PR to catch mistakes and suggest improvements before it's merged. A smart reviewer reads the **tests first** (what is this supposed to do?) and the code second (does it do that?).

Our reviewer leaves two comments:

> 💬 *"What happens if the email is sent but saving the token fails?"*
>
> 💬 *"Please don't log the token value; logs are visible to many people."*

**Logs** are text records a running program writes about what it's doing ("10:02 sent reset email to user 4812"), used later to investigate problems. Lots of people can read them, so writing a working token into a log is like pinning the cloakroom ticket to the noticeboard. 📌

The engineer fixes both before merging.

**Why review, when tests pass?** Because review catches things tests don't: security holes, secrets in logs, confusing code, and situations nobody thought to test. Checking what gets logged is a routine review item: logs must be useful for investigating problems without leaking secrets.`,words:["codebase","pull request","merge","code review","logs"],quiz:{q:"Which problem is a code reviewer most likely to catch that the tests missed?",options:["The token value being written into the logs","The 15:00 boundary being wrong","A misspelt column name"],answer:0,why:`Tests check behaviour someone thought to test; nobody wrote a test for "don't log secrets". The boundary and the column name are exactly what the unit and integration tests are there to catch.`}},{emoji:"🤖",title:"Continuous integration: the robot that never forgets",explain:{what:"Continuous integration (CI) is a service that automatically runs the tests and other checks every time code is pushed, and blocks merging if any fail.",how:"Each push triggers the robot: it runs unit tests, integration tests, style checks and type checks, then marks the pull request green (all passed) or red (something failed). Only green PRs can merge.",why:"People forget; robots don't. CI guarantees every change gets the same checks, so one person's slip can't break the shared code for everyone."},body:`Humans are forgetful. "I'm sure I ran the tests..." 🙃 So teams hand the boring checking job to a robot.

**Continuous integration**, or **CI**, is a service that automatically runs the tests and other checks every time someone **pushes** code (sends their latest changes up to the shared system), and **blocks the merge** if anything fails.

Each time our engineer pushes, CI runs:

| Check | What it looks at |
|---|---|
| Unit tests | Token logic: expiry, single use, length |
| Integration tests | Storing and finding tokens in a test database |
| Style check | Is the code laid out the way the team agreed (spacing, naming)? |
| Type check | Are values used sensibly, e.g. never subtracting a word from a time? |

When every check passes, people say CI is **green** ✅ (a failure shows **red** ❌). The pull request **cannot be merged until CI is green**.

Picture the alternative. Ten engineers, each merging several times a day, each trusting themselves to remember to run every test. Sooner or later someone forgets, a broken change slips into the shared code, and everyone else's work breaks too. CI makes the checks **automatic and identical for everyone**, every single time.

Notice what CI usually runs: the fast unit and integration tests. That's the testing pyramid paying off again: a few seconds of checks on every push, rather than hours.`,words:["CI","push","style check","type check","green"],quiz:{q:"Your pull request has one failing unit test, so CI shows red. What happens?",options:["It merges anyway, since reviewers approved it","CI deletes your code","It cannot be merged until the failure is fixed and CI is green"],answer:2,why:"CI blocks merging until every check passes. Reviewer approval doesn't override a red build, because the whole point is that no broken change reaches the shared code."}},{emoji:"🎭",title:"Staging, deploying and releasing",explain:{what:"Staging is a private practice copy of the live system; deploying puts code onto servers; releasing makes a feature available to users.",how:"After merging, code goes to staging for hands-on trials. Then it is deployed to the production servers, often switched off, and released by switching it on for some or all users.",why:"Separating deploy from release turns going live into a dial: you can let a few users in, watch, widen it, or switch it off quickly if something breaks."},body:`The change is merged. Is it live? Not yet! A few more words first.

A **server** is a computer, usually in a big data centre, that runs the website and answers people's requests around the clock.

**Staging** is a private copy of the live system, running on its own servers, used to try changes before real users see them. It's the dress rehearsal 🎭: same stage, same costumes, empty theatre. After merging, the team tests the reset flow on staging by hand with test accounts.

Next, two words people often mix up:

- To **deploy** means to put the new code onto the servers.
- To **release** means to make the new feature available to users.

They can be **separate steps**. Teams can deploy code with the new feature switched *off*, then release it by switching it *on* for some users, and later for everyone. It's like a theatre installing new scenery overnight (deploying) but only revealing it at the next performance (releasing).

**Why does separating them help?** Because it gives you a dial instead of a light switch. 🎚️ You can turn a feature on for 1 percent of users, watch, then turn it up, or turn it straight back off if something goes wrong, without rushing out new code.

That dial is exactly what the next bite uses.`,words:["server","staging","deploy","release"],quiz:{q:"The new code is on the production servers but switched off for every user. Has it been deployed, released, or both?",options:["Released but not deployed","Deployed but not released","Both"],answer:1,why:"Deploying means the code is on the servers. Releasing means users can actually use the feature. Code switched off for everyone is deployed but not released."}},{emoji:"🐤",title:"Staged rollout: start small, watch closely",explain:{what:"A staged (canary) rollout releases a change to a small share of users first, then more, while watching error rate and latency.",how:"Turn the feature on for, say, 1 percent; watch the signals for a set time; if they stay healthy, go to 10 percent, then everyone. If they get worse, stop.",why:"It limits the blast radius: a bad change hurts a small group for a short time instead of everybody. Error rate and latency show a regression before users report it."},body:`Back to the restaurant: the new dish is a special for a few tables first. In software that's a **staged rollout** (also called a **canary rollout**): releasing to a small share of users first, say 1 percent, then more, watching for problems at each step.

Why "canary"? Coal miners once carried a canary underground. 🐤 If dangerous gas leaked, the small bird was affected first, warning the miners while there was still time to get out.

The number of users a problem can hit is called the **blast radius**. 💥 Staging the rollout keeps it small. Suppose our website has 1 million users and the email link is broken:

| Release to | Users hitting the broken link |
|---|---|
| 1 percent | 1,000,000 × 0.01 = **10,000** |
| 10 percent | 1,000,000 × 0.10 = **100,000** |
| Everyone | **1,000,000** |

Same bug, a hundred times less damage, just by starting small.

**But how do you notice a problem before users complain?** You watch two numbers. Each time someone's browser asks the server for something, that's a **request**.

- **Error rate**: the share of requests that fail. 2 failures out of 1,000 requests is 0.2 percent.
- **Latency**: how long a request takes to get an answer, usually in milliseconds. 200 ms feels instant; 3,000 ms feels broken.

If the new code makes things worse than before, that's called a **regression** (the software has gone backwards). Error rate and latency are the signals that reveal a regression **before users write in to report it**, because most people who hit an error don't report it; they just leave.`,words:["staged rollout","canary","blast radius","request","error rate","latency","regression"],quiz:{q:"A site has 500,000 users. A bug ships to a 1 percent rollout. How many users can it hit?",options:["5,000","50,000","500"],answer:0,why:"500,000 × 0.01 = 5,000. That's the blast radius. Releasing to everyone at once would have exposed all 500,000."}},{emoji:"🚨",title:"Agree the rollback rule before you start",explain:{what:"A rollback trigger is a threshold, agreed and written down before release, that says exactly when to undo the release.",how:"The team picks the signals (error rate, latency), the limits (1 percent, 800 ms) and how long to watch each stage. During rollout they compare the live numbers with the limits; crossing one means roll back, no debate.",why:'Under pressure at 11 p.m., people argue about whether a problem is "bad enough" and talk themselves into waiting. Deciding in advance removes that temptation and makes the response fast and calm.'},body:`Imagine it's 11 p.m. The error rate is 1.4 percent. One person says *"that's fine, it'll settle"*, another says *"undo it now!"* Everyone is tired, the boss wants the launch to succeed, and nobody wants to admit their feature is broken. 😬 Under that pressure, people talk themselves into whatever they're hoping for.

The fix: decide **before** the release. A **rollback** means undoing a release, going back to the previous version. A **threshold** is the line which, once crossed, triggers an action. The team writes the rollback rule down in advance:

| Stage | Share of users | Watch for at least | Roll back if |
|---|---|---|---|
| 1 | 1 percent | 1 hour | reset error rate above 1 percent, or reset page latency above 800 ms |
| 2 | 10 percent | 1 day | same thresholds |
| 3 | 100 percent | ongoing | same thresholds |

Now nobody argues about whether 1.4 percent is "bad enough". It's above 1 percent, so: **roll back**. The decision was made calmly, in daylight, and now it's simply followed.

What actually happened at stage 1:

| Signal | Threshold | Measured | Verdict |
|---|---|---|---|
| Error rate | 1 percent | 0.1 percent | ✅ under |
| Latency | 800 ms | 200 ms | ✅ under |

Both healthy, so the rollout moves on to stage 2.

And if a threshold *had* been crossed? **Roll back first, investigate second.** Users get the working version back straight away; the detective work happens afterwards, without the pressure.`,words:["rollback","threshold"],quiz:{q:'Stage 1 shows an error rate of 0.6 percent and latency of 950 ms. The agreed rule is "roll back if errors exceed 1 percent or latency exceeds 800 ms". What now?',options:["Carry on, the error rate is fine","Hold a meeting to debate it","Roll back, because latency crossed its threshold"],answer:2,why:"Either signal crossing its line triggers rollback, and 950 ms is above 800 ms. The whole point of agreeing in advance is that you don't need a debate."}},{emoji:"🗃️",title:"Database changes: expand, then contract",explain:{what:"Expand then contract is a safe way to change a database while old and new code run side by side: add things as optional first, tighten them only later.",how:"Add the new column as optional; deploy code that fills it; backfill old rows; and only once no old code is running, make it required. Finally remove leftovers.",why:"During a rollout some servers still run old code that knows nothing about the new column. Making it required straight away would make the database reject their rows and break the site."},body:`Our feature needs a new **required** column, \`reset_token_hash\`, in a database table. *Required* (written **NOT NULL** in database language) means every row must have a value there. **Null** is the database word for *"empty, no value"*. An **optional** (or **nullable**) column may be left empty.

A planned change to a database's structure, like adding a column, is called a **database migration**.

Here's the trap. 🪤 During a rollout, **old and new versions of the code run side by side**: some servers have the new code, some still have the old. The old code has never heard of \`reset_token_hash\`, so when it saves a row, it leaves that column empty. If the column is already *required*, the database refuses the row, and those servers start failing.

The safe recipe is called **expand, then contract**: first *expand* (add new things in a way that breaks nothing), later *contract* (tighten up and remove old things).

\`\`\`text
Step 1  Add the column as OPTIONAL (nullable).    Old code: unaffected.  New code: not yet deployed.
Step 2  Deploy new code that WRITES the column.   Old and new code run side by side; both work.
Step 3  Backfill: fill the column for old rows.   Every row now has a value.
Step 4  Make the column REQUIRED.                 Safe only once no old code is running.
Step 5  (Later) remove anything that only existed for the old code.
\`\`\`

To **backfill** means to go back and fill in values for rows that were created before the column existed.

Let's check each step with the old code still running:

| After step | Old code saves a row without the new column | Result |
|---|---|---|
| 1 | column optional, empty allowed | ✅ works |
| 2 | still optional | ✅ works (new code fills it in) |
| 3 | still optional | ✅ works |
| 4 | done only after old code is gone | ✅ nobody left to break |

Each step is safe on its own and can be undone. That's the answer to the classic question *"how do you deploy a new required column without breaking the previous version?"*`,words:["required column","NOT NULL","null","nullable","database migration","expand then contract","backfill"],quiz:{q:"Why can't you add `reset_token_hash` as a required column in one step?",options:["Databases don't allow new columns","Old code still running during the rollout would save rows without it, and the database would reject them","Required columns are slower"],answer:1,why:"Old and new code overlap during a release. Old code leaves the new column empty, which a required column refuses, so its saves fail. Adding columns is fine; making them required too early is the problem."}},{emoji:"🧭",title:"Worked example: the whole journey in one go",explain:{what:"A complete walk-through of one feature, the password reset link, from written requirement to monitored release.",how:"Follow the stages in order: criteria, tests at three levels, pull request and review, CI, staging, staged release with an agreed rollback rule, a careful database change, then ongoing monitoring.",why:"Seeing every stage on one concrete feature is what lets you answer lifecycle questions with a real story and a reason for each step, instead of a memorised list."},body:`Let's walk the reset feature through every stage, with a note on **why** each step earns its place.

**1. Requirement and criteria.** The **product manager** (the person who decides what the product should do and why) writes the user story. The engineer adds three criteria: 15-minute expiry with 15:00 counted as expired; single use; a new request cancels older tokens.
*💡 The "exactly 15:00" chat happens here, in five minutes, not during an incident.*

**2. Tests written alongside the code.** Unit tests with a pretend clock; five integration tests against a test database (store, look up, mark used, cancel older tokens, reject unknown tokens); one E2E test of the full browser journey.
*💡 Every criterion has at least one test, and the fiddly boundary checks live in the fast unit tests.*

**3. Pull request and review.** The PR says what, how tested, where to look. The reviewer asks about a failed save after the email is sent and spots the token in the logs. Both fixed.
*💡 Review catches what tests didn't think to check.*

**4. CI.** Every push runs unit tests, integration tests, style and type checks. No merge until green.
*💡 The robot never forgets to run them.*

**5. Staging.** The team walks through the flow by hand on the dress-rehearsal copy.

**6. Staged release with a rollback rule written first.** 1 percent for an hour, 10 percent for a day, then everyone. Roll back if errors exceed 1 percent or latency exceeds 800 ms. Stage 1 shows 0.1 percent and 200 ms: proceed.
*💡 Small blast radius, early warning signals, no 11 p.m. arguments.*

**7. The database change.** \`reset_token_hash\` arrives by expand-then-contract.
*💡 Old and new code overlap, so every step must work for both.*

**8. Monitoring continues** after 100 percent: the same signals are watched from now on.

If an interviewer says *"tell me how you'd ship a feature"*, this eight-step story is your answer. 🎯`,words:["product manager"],quiz:{q:'In the walk-through, when does the team decide what "too many errors" means?',options:["During the rollout, once they see the numbers","Before the release starts, written down in a table","Only after users complain"],answer:1,why:"The rollback thresholds are agreed before stage 1, so during the release the team simply compares the numbers with the table instead of debating."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these. Now you'll recognise them:

1. **Vague criteria.** *"Should be secure"* can't be tested, so the work never provably ends. **Fix:** write observable behaviour with numbers: *"expires after 15 minutes, works once"*.
2. **Writing tests after the code, from the code.** You end up checking what you built instead of what was asked, like marking your own exam. **Fix:** write tests from the criteria.
3. **Testing everything end to end.** It *feels* thorough, but the suite becomes slow and flaky, and failures are hard to trace. **Fix:** follow the pyramid; push detail down.
4. **Reading the real clock inside your logic.** Then the only way to test a 15-minute expiry is to wait 15 minutes. **Fix:** pass the time in as an input.
5. **Deciding the rollback threshold during the incident.** Under pressure people **rationalise** (invent sensible-sounding reasons for what they already want). **Fix:** decide in advance and write it down.
6. **Making a new column required in one step.** Old code still running breaks. **Fix:** expand first, contract later.
7. **Logging secrets.** Tokens and passwords in logs are a security incident waiting to happen. **Fix:** reviewers check what gets logged.
8. **Re-running a flaky test until it passes.** That hides a real problem and teaches the team to ignore red. **Fix:** repair the test, or **quarantine** it (set it aside so it can't block merges) while someone fixes it.`,words:["rationalise","quarantine"],quiz:{q:"A test fails about one run in five with no code changes. What's the right response?",options:["Keep re-running it until it passes, then merge","Fix it, or quarantine it while someone repairs it","Delete all the end-to-end tests"],answer:1,why:"A flaky test needs repairing or setting aside on purpose. Re-running until green hides the problem and trains everyone to ignore failures. Deleting all E2E tests throws away the useful ones too."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Entry-level question banks include:
- *"What are the phases of the SDLC?"*
- *"How do you test your code?"*
- *"Why is deployment not the final step?"*
- *"How would you handle a critical bug found just before release?"*

Microsoft expects candidates to test their own code for **boundaries and error conditions** (like 14:59 versus 15:00, or a token used twice). Recruiters also increasingly favour graduates whose projects look **production-ready**, so this lifecycle is great material for your **résumé** (the one-or-two-page summary of your experience you send when applying) too.

**What to say out loud.** Walk one feature through the stages briefly, with a reason for each:

> *"I wrote the acceptance criteria first, tested the logic with unit tests and the storage with integration tests, kept one end-to-end test, went through review and CI, and released in stages with a rollback threshold agreed beforehand."*

**Follow-ups to expect, and crisp answers:**

| They ask | You say |
|---|---|
| "Why not just test end to end?" | Slow, flaky and hard to debug; push detail into unit and integration tests. |
| "How do you know a release is healthy?" | Error rate and latency, compared with before the release. |
| "How would you add a required column safely?" | Expand then contract: optional, write, backfill, then required. |
| "What's a flaky test and what do you do?" | One that passes or fails randomly; fix or quarantine it, never just re-run. |
| "Why decide the rollback rule in advance?" | So nobody argues under pressure about whether it's bad enough. |

Notice the pattern: every answer has a **what** and a **why**. That's what makes you sound like you've done it, not just read about it. 💪`,words:["résumé"],quiz:{q:'An interviewer asks "how do you know a release is healthy?" Which answer is strongest?',options:[`"If nobody complains, it's fine."`,'"I watch error rate and latency during a staged rollout and compare them with before, against thresholds agreed in advance."','"I trust the tests."'],answer:1,why:"It names the signals, the comparison, and the agreed thresholds. Waiting for complaints is too late, because most users who hit an error just leave."}},{emoji:"🏁",title:"Recap: from requirement to production",body:`Look at the journey you can now explain:

- 🗺️ The **SDLC**: requirements, design, build, test, review, automated checks (CI), staged release, monitoring. Going live is **not** the end.
- 🎯 A **testable acceptance criterion** states observable behaviour with concrete values: *"expires 15 minutes after creation, works exactly once"*.
- ✍️ **Write criteria first**: they define done, give you test cases before code biases you, and expose edge cases like *"what about exactly 15:00?"* early.
- 🔬 **Unit tests** check logic alone, with a pretend clock and no database. 🗄️ **Integration tests** add a real test database. 🌐 **E2E tests** drive the whole journey in a browser.
- 🔺 **Testing pyramid**: E2E tests are slow, flaky and hard to debug, so keep them few and push detail down.
- 👀 **Code review** catches what tests don't (like secrets in logs); 🤖 **CI** runs the checks on every push and blocks red merges.
- 🐤 **Staged rollout** (1 → 10 → 100 percent) limits the **blast radius**; **error rate** and **latency** reveal a regression before users report it.
- 🚨 Agree the **rollback threshold before** releasing, so nobody argues under pressure. Roll back first, investigate second.
- 🗃️ **Database changes** need **expand then contract**, because old and new code run side by side during a rollout.

Next up: the **✅ Check** step. You'll explain these ideas in your own words and get feedback on what you nailed. You've got this! 🎉`,quiz:{q:"Last one! Which pairing is correct?",options:["Expiry boundary: E2E test. Full browser journey: unit test","Expiry boundary: unit test. Storing tokens: integration test. Full browser journey: E2E test","Everything: E2E test"],answer:1,why:"Each check lives at the lowest level that can catch it: logic in unit tests, database work in integration tests, and the whole journey in one E2E test."}}],glossary:[{term:"software",meaning:"The programs and apps that run on computers and phones, made of written instructions."},{term:"feature",meaning:"One thing a piece of software lets people do, such as resetting a forgotten password."},{term:"SDLC",meaning:"Short for software development lifecycle: the stages every change goes through, from writing down what it should do to watching it once it is live."},{term:"code",meaning:"The written instructions that tell a computer what to do."},{term:"engineer",meaning:"A person whose job is to design, write and look after software. Also called a developer."},{term:"requirement",meaning:"A statement of what the software must do."},{term:"user story",meaning:`A requirement written from the user's point of view: "As a ..., I want ... so that ...".`},{term:"production",meaning:'The live system that real customers use. Often shortened to "prod".'},{term:"monitoring",meaning:"Watching a live system's health, such as how many things fail and how slow it is, so problems are spotted quickly."},{term:"password reset token",meaning:"A long random piece of text inside an emailed reset link. Holding it proves you got the email, so it must expire and work only once."},{term:"string",meaning:"The computer word for a piece of text: a row of characters, like beads on a thread."},{term:"token",meaning:"A small piece of data that proves you are allowed to do something, like a ticket."},{term:"deployment",meaning:"Putting new code onto the computers that run the live system, so the new version is in place."},{term:"expiry",meaning:"The moment after which something stops working."},{term:"database",meaning:"An organised store of information that software can save to and look things up in quickly."},{term:"acceptance criterion",meaning:"One specific, checkable condition a feature must meet to count as done. Plural: criteria."},{term:"testable",meaning:"Able to be checked with a clear yes or no answer."},{term:"observable behaviour",meaning:"Something you can actually see the software do from the outside, such as a link working or an error appearing."},{term:"millisecond",meaning:"One thousandth of a second. Written ms."},{term:"test case",meaning:'One specific situation you check, with the result you expect, such as "use the token at 14 minutes and expect success".'},{term:"bias",meaning:"A built-in lean towards one answer, such as tending to agree with work you did yourself."},{term:"ambiguity",meaning:"When something can be understood in more than one way."},{term:"edge case",meaning:"A tricky situation at the limits of the rules, such as a token used at exactly 15 minutes."},{term:"incident",meaning:"An unplanned problem in the live system that affects users and needs people to drop other work to fix it."},{term:"automated test",meaning:"A small extra program that runs your code with chosen inputs and checks the answers automatically."},{term:"unit test",meaning:"An automated test of one small piece of code on its own, with no database or network. Very fast."},{term:"function",meaning:"A named, reusable chunk of code that takes inputs and gives back an answer, like a recipe card."},{term:"network",meaning:"The connections that let computers talk to each other, such as the internet."},{term:"dependency",meaning:"Something your code relies on to work, such as a database or another service."},{term:"integration test",meaning:"An automated test of your code working together with a real dependency, such as a test database."},{term:"test database",meaning:"A throwaway copy of a database filled with made-up data, which tests can change safely."},{term:"table",meaning:"A grid inside a database, like a spreadsheet, holding one kind of record."},{term:"row",meaning:"One record in a database table, such as one token."},{term:"column",meaning:"One named field in a database table, such as created_at."},{term:"constraint",meaning:'A rule the database itself enforces, such as "no two rows may have the same token".'},{term:"time zone",meaning:"A region's local clock setting, such as London time or New York time. Mixing them up shifts times by hours."},{term:"end-to-end test",meaning:"An automated test that uses the whole system the way a real user would, usually by controlling a browser. Also called an E2E test."},{term:"browser",meaning:"The app you use to visit websites, such as Chrome or Safari."},{term:"test inbox",meaning:"A fake email mailbox that only automated tests use, so they can read the emails the system sends."},{term:"flaky test",meaning:"A test that sometimes passes and sometimes fails with no change to the code, usually because of timing or network delays."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"debug",meaning:"To hunt down the cause of a bug and fix it."},{term:"testing pyramid",meaning:"The idea that you want many unit tests, fewer integration tests and very few end-to-end tests."},{term:"Python",meaning:"A popular programming language whose instructions read almost like English."},{term:"import",meaning:'Python word meaning "bring in this ready-made toolbox so I can use it".'},{term:"secrets",meaning:"A Python toolbox that makes truly unpredictable random values, safe for security tokens."},{term:"datetime",meaning:"A Python tool for a moment in time, such as 1 December 2026 at 10:00."},{term:"timedelta",meaning:"A Python tool for a length of time, such as 15 minutes."},{term:"variable",meaning:"A name that stores a value so you can use it later, like a labelled box."},{term:"def",meaning:'Python word that starts a new function: "here comes a recipe called ...".'},{term:"return",meaning:'Python word meaning "hand this answer back to whoever asked".'},{term:"dictionary",meaning:"A Python collection of labelled values in curly brackets, like a little form with named fields."},{term:"byte",meaning:"A tiny unit of computer data, roughly enough to store one letter."},{term:"Boolean",meaning:"A yes-or-no value. In Python these are written True and False."},{term:"if",meaning:'Python word meaning "only do the indented lines below when this condition is true".'},{term:">=",meaning:'Means "greater than or equal to". 15 >= 15 is true; 14 >= 15 is false.'},{term:"assert",meaning:'Python word meaning "this must be true; if it is not, stop with an error". Used in tests.'},{term:"==",meaning:'Means "is equal to" and compares two values. A single = stores a value instead.'},{term:"len",meaning:"Python's length tool: it counts the items or characters in something."},{term:"hash",meaning:"A scrambled fingerprint of some data made by a one-way formula. You can check data against it but cannot turn it back into the data."},{term:"codebase",meaning:"All of a team's code, kept together in one shared collection."},{term:"pull request",meaning:"A request to combine your changes into the shared codebase, where teammates can read and comment first. Also called a PR."},{term:"merge",meaning:"To combine your changes into the shared codebase."},{term:"code review",meaning:"A teammate reading your pull request to catch mistakes and suggest improvements before it is merged."},{term:"logs",meaning:"Text records a running program writes about what it is doing, used later to investigate problems."},{term:"CI",meaning:"Short for continuous integration: a service that automatically runs tests and checks every time code is pushed, and blocks merging if any fail."},{term:"push",meaning:"To send your latest code changes up to the team's shared system."},{term:"style check",meaning:"An automatic check that code is laid out the way the team agreed, such as spacing and naming."},{term:"type check",meaning:"An automatic check that values are used sensibly, such as never subtracting a word from a time."},{term:"green",meaning:'Team slang for "every automatic check passed". A failure is called red.'},{term:"server",meaning:"A computer, usually in a data centre, that runs a website or app and answers requests all day and night."},{term:"staging",meaning:"A private practice copy of the live system, used to try changes before real users see them."},{term:"deploy",meaning:"To put new code onto the servers."},{term:"release",meaning:"To make a feature available to users. It can happen separately from deploying."},{term:"staged rollout",meaning:"Releasing a change to a small share of users first, then more, while watching for problems."},{term:"canary",meaning:"Another name for a staged rollout's first small group, after the canaries miners used as an early warning of gas."},{term:"blast radius",meaning:"How many users a problem can affect."},{term:"request",meaning:"One message from a user's browser or app asking a server for something, such as a page."},{term:"error rate",meaning:"The share of requests that fail, such as 2 out of 1,000, which is 0.2 percent."},{term:"latency",meaning:"How long a request takes to get its answer, usually measured in milliseconds."},{term:"regression",meaning:"When a change makes software worse than it was before: it has gone backwards."},{term:"rollback",meaning:"Undoing a release and going back to the previous version."},{term:"threshold",meaning:"A line agreed in advance which, once crossed, triggers an action."},{term:"required column",meaning:"A database column that must hold a value in every row."},{term:"NOT NULL",meaning:'The database way of writing "required": the column may never be left empty.'},{term:"null",meaning:'The database word for "empty, no value here".'},{term:"nullable",meaning:"Allowed to be empty. A nullable column is an optional one."},{term:"database migration",meaning:"A planned change to the structure of a database, such as adding a column."},{term:"expand then contract",meaning:"A safe way to change a database during a rollout: add new things as optional first, and only tighten or remove things once no old code is running."},{term:"backfill",meaning:"To go back and fill in values for old rows that existed before a new column was added."},{term:"product manager",meaning:"The person who decides what a product should do and why, and writes or owns the requirements."},{term:"rationalise",meaning:"To invent sensible-sounding reasons for a choice you already wanted to make."},{term:"quarantine",meaning:"To set a flaky test aside on purpose so it cannot block merges while someone repairs it."},{term:"résumé",meaning:"A one or two page summary of your education and experience that you send when applying for jobs. Also called a CV."}]};export{e as default};
