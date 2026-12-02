const e={id:"sdlc-git-review-ci-as-sde1",unitId:"sdlc",order:2,title:"Git workflow, code review and CI: what an SDE I actually does day to day",summary:"Most of a new engineer's day is spent in a loop of branching, committing, opening pull requests, reviewing teammates' code and keeping automated checks passing. This lesson explains each piece from scratch: what Git branches and commits are, why you never force-push a shared branch, what a good pull request description contains, how to review someone else's code, and what to do when the CI build goes red. It ends with how to turn this into specific interview stories that sound like experience rather than a textbook.",keyPoints:["Work on a short-lived branch per change and write commit messages that explain why; the diff already shows what.","Never force-push a branch others have pulled: it rewrites history they already have, so their copies diverge and work can be lost; on your own unshared branch it is fine.","Alternatives to rewriting shared history: merge main into your branch, or squash commits at merge time with the pull request tool.","A pull request description answers: what problem, what approach (and what you rejected), how you tested it, and where the reviewer should look first.","Review by reading description, then tests, then code; ask questions rather than give orders, and mark small style points as nits.","If CI goes red after your change, read the failing job's log, reproduce locally, then fix forward or revert, and say which and why.","A red main branch blocks everyone, so whoever broke it owns restoring it quickly."],body:"",resources:[{title:"Google engineering practices: Code review developer guide",url:"https://google.github.io/eng-practices/review/",type:"article",free:!0},{title:"GitHub docs: About pull requests",url:"https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests",type:"article",free:!0},{title:"Atlassian Git tutorials: Comparing workflows",url:"https://www.atlassian.com/git/tutorials/comparing-workflows",type:"article",free:!0},{title:"Real Python: Introduction to Git and GitHub for Python developers",url:"https://realpython.com/python-git-github-intro/",type:"article",free:!0}],video:{youtubeId:"LheeJPkdCu8",title:"How to Review a Pull Request Like a Senior Developer",channel:"Matt Stauffer"},check:[{q:"Explain why you should never force-push a shared branch, and what you would do instead when you need to clean up your history before a PR.",rubric:["Force-pushing rewrites history others have already pulled, so their local branches diverge and their work can be lost or produce painful conflicts.","On your own branch that nobody else has checked out, rebasing and force-pushing is acceptable; the rule is about shared branches.","Alternatives include merging main into your branch, or squashing at merge time via the PR tooling.","Small, well-described commits reduce the need for history rewriting in the first place."]},{q:"What should a good pull request description contain, and how does each part make the reviewer's job easier?",rubric:["The problem being solved, so the reviewer can judge whether the change fits the goal.","The approach taken and any alternatives rejected, so design questions are answered before they are asked.","How it was tested, so the reviewer knows what is already covered and what to probe.","Where to look first or what is risky, so review effort goes to the parts that matter."]},{q:"A CI build goes red after your merge. Walk through how you respond, and explain why 'a red build is yours to fix' is the team norm.",rubric:["Read the failing job's log to identify the failing check (lint, type check, unit test, integration test) and whether it is caused by your change.","Reproduce locally, fix forward with a small commit or revert if the fix is not quick, and say which you chose and why.","A red main blocks everyone from merging safely, so the person who broke it owns restoring it promptly.","Telling this as a specific story in an interview is stronger than defining CI."]}],bites:[{emoji:"📖",title:"Six people, one book, total chaos",body:`Imagine six friends writing one book together, all typing into the **same document at the same time**. 😱

Someone rewrites chapter 3 while another fixes typos in it. Someone deletes a paragraph a friend was halfway through editing. By lunchtime nobody knows which version is the real one. By evening the book is a mess.

Now imagine a calmer way:
1. Each person drafts their changes on **their own copy**.
2. They show the change to a colleague, who checks it.
3. A **robot proofreader** checks spelling and layout.
4. Only then is the change accepted into the **master copy**.

That calmer way is exactly how teams that build **software** (the programs and apps that run on computers and phones) work every day. The written instructions inside software are called **code**, and the tools for sharing it safely are called Git, pull requests, code review and continuous integration. You'll meet each one in this lesson.

Big tech companies give their newest engineers a job title like **SDE I**: *Software Development Engineer, level 1*, the entry-level job. Most of an SDE I's day is spent in a loop: make a copy, change the code, ask for a check, review teammates' changes, keep the robot happy.

Interviewers rarely ask you to recite definitions of these tools. Instead they ask *"How did your team work?"*, *"Tell me about a time you got difficult feedback"*, or *"Tell me about something that broke"*, and listen for whether you worked the way real teams work.

**By the end you'll be able to describe your workflow with the specific details that make it believable.** Let's go! 🚀`,words:["software","code","SDE I"],quiz:{q:'In the book story, what does the "robot proofreader" stand for?',options:["A teammate reading your change","Automated checks that run on every change","The master copy of the book"],answer:1,why:"The robot is the automated checking service (continuous integration). The teammate reading your change is code review, a different safety net."}},{emoji:"🕰️",title:"Git: a time machine for files",explain:{what:"Git is a version control tool: it records every change to a project's files as a chain of commits, each saying who changed what and why.",how:"You make changes, then save them as a commit with a message. Commits pile up into a history. Everyone has a local copy of the repository and swaps commits with one shared remote copy.",why:"A full history lets a team see exactly which change caused a problem and undo just that change, and lets many people work on the same project without overwriting each other."},body:`Have you ever saved files called \`essay_final.docx\`, \`essay_final_v2.docx\`, \`essay_REALLY_final.docx\`? 😅 **Git** fixes that problem properly.

Git is a **version control** tool: it records every change to a set of files, **who** made it and **why**, so you can look back at the history and undo mistakes.

Three words to know:

- **Repository** (or **repo**): a project folder that Git is tracking, including its full history.
- **Commit**: a saved snapshot of your changes, with a short message describing them. Think of it as a labelled photo of the project at one moment. The project's history is simply a chain of commits, each pointing back to the one before.
- **Remote**: the shared copy of the repository that everyone sends their work to. It usually lives on a **server** (a computer in a data centre that stays on all the time) run by a service such as **GitHub**, a popular website that hosts repositories.

\`\`\`text
History of a repo, one commit at a time (oldest on the left):

  A ------- B ------- C
  "start"   "add      "fix typo
             login"    on login page"
\`\`\`

Every engineer has a full copy of the repository on their own **laptop** (their *local* copy) and swaps commits with the remote. That's how six people can work on one project without typing over each other.

Why keep every snapshot? Because when something breaks, you can see exactly which commit changed what, who did it, and why, then undo just that one. It's an undo button with a diary attached. 📔`,words:["Git","version control","repository","commit","remote","server","GitHub","local","repo"],quiz:{q:"What is a commit?",options:["A saved snapshot of changes with a message explaining them","The shared copy of the project on a server","A teammate's approval of your work"],answer:0,why:"A commit is one labelled snapshot in the project's history. The shared copy on a server is the remote, and an approval belongs to code review."}},{emoji:"🌿",title:"Branches: your own copy to scribble on",explain:{what:"A branch is a separate line of commits where you can work without affecting others; main is the shared branch holding the accepted code.",how:"You create a branch off main, add commits to it, get it checked, then merge it back into main and delete it.",why:"Working on a branch keeps half-finished changes away from everyone else. Keeping branches short-lived stops main drifting far from your starting point, which makes merging back easy."},body:`Back to the book. Each friend drafts on their own copy. In Git, that copy is a **branch**: a separate line of commits where you can work without affecting anyone else.

The special shared branch that holds the accepted, official code is usually called **main**. It's the master copy of the book.

\`\`\`text
main:          A --- B --- C
                            \\
my branch:                   D --- E      (my two new commits)
\`\`\`

You **branch off** main at commit C, then add commits D and E on your own line. Main doesn't change while you work. When your work is checked and accepted, it is **merged**: combined back into main.

The usual team habit is **one short-lived branch per change**:

1. Create a branch off main.
2. Make a few commits.
3. Ask for it to be checked (a pull request, coming soon).
4. Merge it into main.
5. Delete the branch.

**Short-lived** means hours or days, not weeks. Why so short? While you work, teammates keep merging into main. The longer your branch lives, the further main **drifts** away from where you started:

| Branch age | Teammates' changes to main since you started | How painful is merging back? |
|---|---|---|
| 1 day | 3 | Barely noticeable |
| 1 week | 20 | Some careful untangling |
| 6 weeks | 150 | A nightmare 😩 |

Small, quick branches keep everyone close to the same version of the truth.`,words:["branch","main","merge","short-lived branch"],quiz:{q:"Why do teams prefer branches that live for hours or days rather than weeks?",options:["Git deletes old branches automatically after a week","Long branches use too much disk space","The longer a branch lives, the more main changes underneath it, and the harder merging back becomes"],answer:2,why:"Teammates keep merging into main while you work. A six-week branch must be untangled from 150 other changes; a one-day branch barely notices."}},{emoji:"✉️",title:"Commit messages: say why, not what",explain:{what:"A commit message is the note attached to a commit; a good one explains why the change was made, because the diff already shows what changed.",how:"Write a short summary line, a blank line, then a body giving the cause, the reasoning and any test added. Keep each commit to one logical step.",why:'Months later the code is visible but the reasoning is not. A "why" message lets future readers understand and safely change the code; "fix" tells them nothing.'},body:`Every commit has a message. Beginners write things like \`fix\` or \`updates\`. Six months later, someone reading the history learns... nothing. 🤷

The trick: **the diff already shows *what* changed; only you know *why*.** A **diff** is the line-by-line difference between two versions: which lines were added (shown with \`+\`) and which were removed (shown with \`-\`).

So the message should explain the reason. Here's a strong one:

\`\`\`text
Fix off-by-one in pagination cursor

The cursor was compared with <= against the page end, which
returned the boundary row twice. Adds a regression test.
\`\`\`

Let's decode it word by word:

- **Pagination** means splitting a long list into pages, like search results shown 20 at a time.
- A **cursor** here is a bookmark that remembers where the last page ended, so the next page starts in the right place.
- An **off-by-one** bug is being one position too far or too short, a classic mistake. Here \`<=\` ("less than or equal to") included the boundary item, so the last item on page 1 also appeared at the top of page 2.
- A **regression test** is a test written for a bug that was once fixed, so the bug can't quietly come back. (A **regression** is when something that used to work breaks again.)

The shape of the message:
1. **First line**: a short summary, under about 60 characters, so it fits in one-line history views.
2. **Blank line.**
3. **Body**: the cause, the reasoning, and the test that protects the fix.

Each commit should also be **one logical step**: one fix, or one small feature piece. Then each message has one clear "why", and any single step can be undone on its own.`,words:["diff","pagination","cursor","off-by-one","regression test","regression"],quiz:{q:"Which commit message is best?",options:['"updates"','"Changed <= to < on line 57"','"Fix duplicate row at page boundary: <= included the last row in both pages. Adds regression test."'],answer:2,why:"The third explains why the change was needed and how the fix is protected. The second only repeats the diff, which anyone can already see."}},{emoji:"⌨️",title:"Six commands, start to finish",explain:{what:"This is the everyday Git command sequence for one change: branch, stage, commit, fetch, rebase (or merge), push.",how:"You create a branch, choose which edits go in a commit, save it with a message, download teammates' latest work, bring your branch up to date on top of it, then send your branch to the remote.",why:"It keeps your work isolated, your history tidy, and your branch current with main before anyone reviews it, so the review and merge go smoothly."},body:"Engineers type Git **commands** (instructions typed as text) into a **terminal**: a text-only app where you control the computer by typing instead of clicking. Here's a typical sequence for one change:\n\n```text\ngit switch -c fix-pagination       # 1. create and move to a new branch\n# ... edit files ...\ngit add pagination.py test_pagination.py   # 2. choose which changes go in the commit\ngit commit                         # 3. save the commit and write the message\ngit fetch origin                   # 4. download the latest commits from the remote\ngit rebase origin/main             # 5. replay my commits on top of the latest main\ngit push -u origin fix-pagination  # 6. send my branch to the remote\n```\n\n(Everything after a `#` is a note for humans.)\n\n1. `git switch -c fix-pagination` **creates** a new branch called `fix-pagination` and moves you onto it, so your work is kept apart from main.\n2. `git add` **stages** files: it picks which changes go into the next commit. You might deliberately leave out an unrelated edit.\n3. `git commit` saves the snapshot and opens a text editor for your message.\n4. `git fetch origin` downloads what teammates have merged since you started, **without changing your files**. `origin` is the usual nickname for the remote.\n5. `git rebase origin/main` brings your branch up to date. **Rebase** means *\"lift my commits off and replay them on top of the newest main, as if I'd started from there\"*. Some teams prefer `git merge origin/main`, which combines the newest main into your branch instead. Both bring you up to date.\n6. `git push -u origin fix-pagination` **pushes**: sends your branch's commits up to the remote. The opposite, **pull**, fetches teammates' commits and adds them to your branch.\n\nOne crucial detail about rebase: replaying commits creates **brand-new commits** with new identities, even if the changes inside look identical. Remember that. It's the root of the next big danger. ⚠️",words:["command","terminal","stage","origin","rebase","push","pull"],quiz:{q:"You ran `git rebase origin/main`. What happened to your commits?",options:["They were deleted","They were replayed on top of the newest main as brand-new commits","They were sent to the remote"],answer:1,why:"Rebase lifts your commits and replays them after the latest main, creating new commits with new identities. Sending them to the remote is `git push`."}},{emoji:"🤖",title:"Continuous integration: the robot proofreader",explain:{what:"Continuous integration (CI) is a service that automatically runs checks (jobs) on every push; the whole run is the build, and it is green if all pass and red if any fail.",how:"Each push starts a build: a linter checks style, a type checker checks values are used consistently, and unit and integration tests check behaviour. A red build blocks the merge.",why:"People forget or cut corners; CI never does. It applies the same checks to every change, so broken code is caught before it lands in main and slows everyone down."},body:`Remember the robot proofreader from the book story? In software it's called **continuous integration**, or **CI**: a service that automatically runs checks on **every push** and blocks merging if any fail.

Each set of checks is called a **job**. The whole run of jobs is called the **build** (or the **pipeline**). A typical CI build:

| Job | What it checks | Python tool example |
|---|---|---|
| **Linter** | Code style and common mistakes, like an unused name or a missing bracket | \`ruff\` |
| **Type checker** | Values used consistently, e.g. never passing text where a number is expected | \`mypy\` |
| **Unit tests** | Small pieces of code, each on its own, give the right answers | \`pytest\` |
| **Integration tests** | Code working with real parts, such as a database | \`pytest\` |

Quick definitions:
- A **test** is a small extra program that runs your code with chosen inputs and checks the answers.
- A **unit test** checks one small piece alone. An **integration test** checks pieces working together, often with a **database** (an organised store of information the software saves to and looks things up in).
- Integration tests often run against a database inside a temporary **container**: a sealed, throwaway mini-computer that CI creates for the run and destroys afterwards, so every run starts clean.
- Some builds also send the change to **staging**, a private copy of the live system, for a final try-out.

If every job passes, the build is **green** ✅. If any fails, it's **red** ❌, and the branch cannot merge.

Why have a robot at all? Humans forget to run checks, or run them slightly differently. CI runs **the same checks, the same way, for everyone, every time**. One person's slip can't sneak into the shared code.`,words:["CI","job","build","pipeline","linter","type checker","pytest","test","unit test","integration test","database","container","staging","green"],quiz:{q:"Your code passes all tests, but the linter finds an unused name. What colour is the build?",options:["Red, because any failing job makes the build red","Green, because the tests passed","Half green"],answer:0,why:"A build is green only if every job passes. One failing job, even a style check, turns it red and blocks the merge."}},{emoji:"🐍",title:"Run what CI runs, before you push",explain:{what:"A small Python script that runs the same checks as CI (linter, type checker, tests) on your own laptop before you push.",how:"It goes through a list of commands, runs each one, and looks at its exit code. The first non-zero code means failure, so it reports which check failed and stops; otherwise it reports success.",why:`Catching a red build locally takes seconds and saves a slow push-wait-fix cycle in CI. Copying CI's exact commands means "passes here" really predicts "passes there".`},body:`CI will run the checks anyway, but finding a failure on your own laptop saves a round trip: push, wait, see red, fix, push again. Here's a small **Python** script (Python is a popular programming language that reads almost like English) that runs the same checks in order:

\`\`\`python
import subprocess
import sys

CHECKS = [
    ["ruff", "check", "."],
    ["mypy", "src"],
    ["pytest", "-q"],
]


def run_checks():
    for cmd in CHECKS:
        print("running:", " ".join(cmd))
        result = subprocess.run(cmd)
        if result.returncode != 0:
            print("FAILED:", " ".join(cmd))
            return 1
    print("all checks passed")
    return 0


if __name__ == "__main__":
    sys.exit(run_checks())
\`\`\`

Line by line:

- **\`import\`** brings in a ready-made toolbox. **\`subprocess\`** lets Python run other programs; **\`sys\`** lets the script report success or failure when it ends.
- \`CHECKS\` is a **variable** (a named box holding a value). It holds a **list** (an ordered collection in square brackets) of commands, each written as a list of words: the linter, the type checker, the test runner. Copy these from your project's CI settings so they match exactly.
- **\`def\`** creates a **function**: a named, reusable recipe. This one is called \`run_checks\`.
- \`for cmd in CHECKS:\` is a **for loop**: *"for each command, one at a time, do the indented lines"*.
- **\`print\`** shows text on screen. \`" ".join(cmd)\` glues the words back together with spaces.
- \`subprocess.run(cmd)\` runs one command and waits for it to finish.
- Every program ends with an **exit code**: **0 means success**, anything else means failure. \`result.returncode\` holds it. **\`!=\`** means *"is not equal to"*.
- **\`if\`** means *"only when this is true"*. On failure we print which check failed and **\`return\`** (hand back) 1 straight away. No point running tests if the linter already failed.
- If all pass, return 0.
- \`sys.exit(run_checks())\` makes the whole script succeed or fail, so it could run automatically before every push.`,words:["Python","import","subprocess","variable","list","def","function","for loop","print","exit code","!=","if","return"],quiz:{q:"The linter finishes with exit code 0, then `mypy` finishes with exit code 1. What does the script do?",options:["Runs pytest anyway, then reports success",'Prints "FAILED: mypy src" and returns 1 without running pytest',"Restarts from the linter"],answer:1,why:"Exit code 1 is not 0, so the `if` is true: it prints the failure and returns 1 immediately. Pytest never runs, because the code already failed a check."}},{emoji:"💥",title:"Why you never force-push a shared branch",explain:{what:"Force-pushing overwrites the remote branch's history with yours. On a branch others have pulled, it rewrites history they already have.",how:"Rebasing or squashing makes new commits; a force-push replaces the old ones on the remote. Teammates' copies still contain the old commits plus their own work, so their branches diverge from the remote.",why:"Diverged branches cause painful conflicts and can lose someone's work. That's why the rule is: force-push only your own unshared branch, never a shared one."},body:`Rebasing creates **new** commits. So if your branch was already on the remote, a normal push is refused: Git sees the remote's history and yours no longer match. To push anyway you'd need a **force-push**: a push that **overwrites** the remote branch's history with yours, even though they differ.

On **your own branch that nobody else has downloaded**, that's fine and common. On a **shared** branch, it's dangerous. Let's trace why, step by step:

\`\`\`text
Step 1. Remote branch "feature":           A - B - C
        Priya pulls it, adds commit D:     A - B - C - D   (on Priya's laptop)

Step 2. You rebase and squash B and C into one new commit X,
        then force-push. Remote now:       A - X

Step 3. Priya pulls. Her history has B, C, D; the remote has X.
        Git sees two different histories:  A - B - C - D   versus   A - X
        Her branch has "diverged". Pulling produces conflicts on every
        line B and C touched, and if she force-pushes her version back,
        your X is lost; if she resets to the remote, her D is lost.
\`\`\`

New words in that trace:
- To **squash** is to combine several commits into one.
- Two histories have **diverged** when they've split apart and no longer share the same chain.
- A **conflict** happens when two changes edit the same lines and Git can't combine them automatically, so a person must decide line by line.

Priya now has only bad choices: hours of conflicts, losing your work, or losing hers. 😬

Think of a shared recipe book. You quietly tear out pages 4 and 5 and glue in a rewritten page. Priya, who had already written page 6 based on the old pages 4 and 5, now has a book that doesn't fit the original. **Force-pushing rewrites history that others already have.**`,words:["force-push","squash","diverged","conflict"],quiz:{q:"You rebased your own branch, which nobody else has downloaded, and need to force-push it. Is that OK?",options:["No, force-pushing is never allowed","Only if CI is green","Yes: nobody else has that history, so nothing of theirs can diverge"],answer:2,why:"The danger is rewriting history other people already have. On a branch only you use, there's no one to break, so rebasing and force-pushing is normal."}},{emoji:"🧹",title:"Cleaning up without rewriting shared history",explain:{what:"Safe ways to tidy or update a shared branch without rewriting history teammates already have.",how:`Merge main into your branch (adds a merge commit, rewrites nothing), use the pull request tool's "squash and merge" to combine commits only when they land on main, and keep commits small and well described from the start.`,why:"These give a clean main and an up-to-date branch while every teammate's copy stays consistent, so nobody's work diverges or gets lost."},body:`Sometimes your shared branch has messy history ("wip", "oops", "fix again") and you want it neat before it lands. Three safe options:

**1. Merge main into your branch instead of rebasing.** To catch up with main, run a merge. It adds one extra **merge commit** (a commit whose job is to join two lines of history) but it **never rewrites** anything others already have. Priya pulls and simply receives one more commit. No divergence. 😌

\`\`\`text
main:      A --- B --- E
                  \\     \\
feature:           C --- D --- M     (M = merge commit joining E in)
\`\`\`

**2. Squash at merge time.** Most pull request tools offer a **"squash and merge"** button. It combines all of a pull request's commits into **one** commit at the moment it lands on main. Main gets a single clean commit, and nobody ever rewrote a shared branch.

| Before (on the branch) | After "squash and merge" (on main) |
|---|---|
| "wip", "oops", "fix tests", "really fix tests" | one commit: "Fix duplicate rows at page boundary" |

**3. Make small, well-described commits from the start.** If every commit is one logical step with a good message, there's much less mess to clean up, so you rarely want to rewrite anything.

And if you truly **must** rewrite a branch others use? **Tell them first**, so they can save their work and re-sync on purpose instead of being ambushed.

The rule in one line: **rewrite only what is yours alone; for shared branches, merge or squash at merge time.**`,words:["merge commit","squash and merge"],quiz:{q:"A teammate has pulled your branch, and you want main to receive just one tidy commit. Best move?",options:["Rebase, squash and force-push the branch",'Leave the branch alone and use "squash and merge" when the pull request lands',"Delete the branch and start again"],answer:1,why:"Squash and merge combines the commits only as they land on main, so the shared branch is never rewritten. Rebasing and force-pushing would break your teammate's copy."}},{emoji:"📝",title:"Writing a pull request people want to review",explain:{what:"A pull request asks the team to merge your branch into main; its description tells the reviewer the problem, your approach and rejected alternatives, how you tested it, and where to look first.",how:"Keep the PR small, then fill in those four parts. Link the ticket, name what you rejected and why, list tests, and point at the risky lines while labelling mechanical parts.",why:"Each part removes work from the reviewer: they can check the change fits the goal, skip obvious design questions, know what's already tested, and spend attention where the risk is."},body:`A **pull request** (**PR**) is a request to merge your branch into main, shown as a web page where teammates read the diff and leave comments.

A PR is a request for **someone else's time**, so make it cheap to review. Two habits:

**Keep it small.** A common guideline is a few hundred changed lines at most. Split bigger work into a sequence of PRs. A 2,000-line PR gets skimmed; a 200-line one gets read.

**Write a description that answers four questions:**

| Section | What to write | How it helps the reviewer |
|---|---|---|
| **Problem** | What's wrong or needed, with a link to the **ticket** | Lets them judge whether the change fits the goal |
| **Approach** | How you solved it, and **alternatives you rejected, and why** | Answers design questions before they're asked |
| **Testing** | Tests you added or ran, and what you checked by hand | Tells them what's covered and what to probe |
| **Where to look** | The risky or non-obvious part; which parts are mechanical | Sends their attention to what matters |

A **ticket** is an entry in the team's to-do tracker describing one bug or request, with a number like #412.

Why does each part matter? Picture reviewing **without** it: you'd have to guess the goal, wonder whether the author considered the obvious alternative, re-test everything yourself, and read every line with equal care. The description saves all of that.

**Mechanical changes** are repetitive edits that need no thought, like renaming something in 40 files. Say so, and point to the few lines that do need thought. Otherwise the reviewer spends their energy on 40 boring files and skims past the one line that matters. 🎯

Don't repeat the diff in the description ("changed \`<=\` to \`<\`"). The reviewer can see that. Explain the **problem, the reason and the testing**.`,words:["pull request","ticket","mechanical change"],quiz:{q:"Why mention an alternative you rejected in the PR description?",options:["To make the description longer","To show you know more than the reviewer","It answers the reviewer's likely design question before they ask it"],answer:2,why:'Reviewers often think "why not do it the other way?" Answering that up front saves a round of comments and shows you weighed the options.'}},{emoji:"🔍",title:"Reviewing someone else's code",explain:{what:"Code review is reading a teammate's pull request to catch bugs and suggest improvements before it merges.",how:'Read the description, then the tests, then the code. Ask about correctness, test coverage, empty input, errors and boundaries first; leave style for last, phrase points as questions, and label minor ones "nit:".',why:"That order puts effort where bugs hide. Questions keep the conversation open (you might be the one who misunderstood), and labelled nits stop small preferences from blocking good changes."},body:`As a new graduate you'll **give** reviews as well as receive them. **Code review** means a teammate (the **reviewer**) reading a PR to catch **bugs** (mistakes that make code behave wrongly) and suggest improvements. When it's ready, they **approve** it.

**Read in this order:**
1. **Description**: what is this supposed to do?
2. **Tests**: what does the author *think* the behaviour is?
3. **Code**: does it actually do that?

**Ask the important questions first:**
- Is the behaviour correct?
- Would the tests catch it if it broke?
- What happens on **empty input** (an empty list, a blank form), on an error, or at a **boundary** (the very first or last item, a limit like exactly 15 minutes)?

Comments about names and style come **last**. A review that debates a variable name while a bug sits in the logic has wasted everyone's time.

**Prefer questions to commands:**

| Instead of... | Try... | Why |
|---|---|---|
| "Handle the empty list." | "What happens if the list is empty here?" | Invites the author to think, and might reveal *you* misunderstood |
| "Rename this." | "nit: \`cur\` could be \`cursor\` for readability." | Marks it as optional |

A **nit** (short for nitpick) is a minor comment, usually about style, that **shouldn't block merging**. Labelling it "nit:" tells the author they can take it or leave it.

**Approve** when the change is clearly an improvement and remaining points are small. Blocking a PR over style wastes the team's time.

Google publishes its engineering practices guide on code review for free. It's worth reading once. 📚`,words:["code review","reviewer","bug","approve","empty input","boundary","nit"],quiz:{q:"You spot a possible crash on an empty list and a variable you'd name differently. What should your review lead with?",options:["The question about the empty list","The naming suggestion","Neither; approve and move on"],answer:0,why:"Behaviour comes first: a crash matters far more than a name. Lead with the empty-list question, and add the naming point labelled as a nit."}},{emoji:"🚨",title:"When the build goes red: your four steps",explain:{what:"The usual response when a build goes red after your change: read the log, reproduce, fix forward or revert, and tell the team.",how:"Find the failing check and error in the log and decide if your change caused it; make it fail on your laptop; push a quick fix or revert if the fix isn't quick; then announce what happened.",why:"Each step turns panic into a routine. Choosing revert when the fix is slow gets main green fast, and saying which you chose and why keeps the team informed and trusting you."},body:`You merged. Twenty minutes later, CI on main shows red. ❌ If a build goes red after **your** change, even after it merged, **it's yours to fix**. Here's the drill:

**1. Read the failing job's log.** A **log** is the text record a program writes as it runs. Find **which** check failed (lint, type check, unit test or integration test) and the **exact** error message. Then ask: *is it caused by my change?* Does it touch my files? Was main green just before my merge?

**2. Reproduce it locally.** Run the same command on your own laptop. If you can make it fail on demand, you can fix it and prove the fix works.

**3. Fix forward or revert.**
- To **fix forward** is to fix the problem with a new, small corrective commit.
- To **revert** is to add a new commit that undoes an earlier commit, putting the code back as it was.

How to choose:

| Situation | Choice | Why |
|---|---|---|
| Fix is quick and obvious (minutes) | Fix forward | Main is green again almost as fast |
| Fix is unclear or slow | Revert | Main goes green **now**; you fix it calmly on a branch |

Whatever you pick, **say which and why**: *"Reverting, because I don't understand the failure yet."*

**4. Tell the team** briefly: what broke, what you did, that it's fixed.

**What not to do:** press "re-run" again and again hoping it turns green. If a test really is a **flaky test** (one that fails randomly without any code change), fix it or **quarantine** it: move it out of the set of tests that can block merging while someone repairs it. Retrying until green hides real problems. 🙈`,words:["log","reproduce","fix forward","revert","flaky test","quarantine"],quiz:{q:"Main went red after your merge. You've read the log but don't yet understand the failure. Best move?",options:["Re-run the build until it passes","Revert your change so main is green, then investigate on a branch","Wait until tomorrow to look properly"],answer:1,why:"When the fix isn't quick, revert first so nobody else is blocked, then investigate calmly. Re-running hides the problem, and waiting leaves the whole team stuck."}},{emoji:"🧱",title:"Why a red main is everyone's problem",explain:{what:`"A red build is yours to fix" is the team rule that whoever's change turned main red restores it to green quickly.`,how:"The person who merged the breaking change reads the log, then fixes forward or reverts at once, before investigating at length.",why:"A red main blocks every engineer from merging safely, because no one can tell whose change caused a failure. The cost grows with every person and every minute, and the author has the most context to fix it fastest."},body:`Why is *"a red build is yours to fix"* a firm team rule? Picture the shared kitchen. 🍳

You leave a broken glass on the counter. Now nobody can safely cook. They have to stop and ask, *"Did I do this? Is it safe to put my dish down here?"*

A red main works exactly like that:

\`\`\`text
10:00  You merge. Main turns red.
10:05  Ana's PR goes red too. Is it her code, or main? She can't tell.
10:10  Ben waits before merging, unsure if it's safe.
10:20  Chen re-runs his build three times, confused.
10:30  Four engineers have each lost time on one person's break.
\`\`\`

When main is red, **nobody can merge safely**, because nobody can tell whether a new failure is theirs or yours. Every minute it stays red, the cost is multiplied by the number of people on the team.

| Team size | Time main stays red | Engineer-time lost (roughly) |
|---|---|---|
| 5 | 1 hour | up to 5 hours |
| 20 | 1 hour | up to 20 hours 🤯 |

That's why the person who broke it **owns** restoring it, **promptly**. Not because of blame, but because they have the most context about the change, and every minute counts.

It's also why "leave it red while I investigate for an hour" is a mistake. If the fix isn't quick, **revert first**: main goes green in minutes, everyone gets unblocked, and you investigate in peace.`,quiz:{q:"Why does a red main hurt the whole team, not just the person who broke it?",options:["Because nobody can merge safely: they can't tell whether a failure is theirs or not","Because CI deletes everyone's branches","Because managers get an alert"],answer:0,why:"A red main hides whether new failures come from your change or theirs, so everyone is blocked or confused. That's why the author restores it fast."}},{emoji:"🚩",title:"Release words you should recognise",explain:{what:"Four release words: trunk-based development, feature flags, canary (staged) rollouts and rollback.",how:"Teams merge to main often; switch merged code on and off with flags; release to a small share of users while watching error rate and latency; and keep an agreed way back to the previous version.",why:"Each one shrinks risk: small merges are easy to combine, flags separate merging from switching on, canaries limit how many users a bug hits, and a pre-agreed rollback makes recovery fast and calm."},body:`You won't run all of these as a new graduate, but you should know **what they are and why a team would use them**.

**Trunk-based development** 🌳: everyone merges into main (sometimes called the *trunk*) frequently, and branches live hours or days. It's the "short-lived branch" habit taken seriously.

**Feature flag** 🚩: a setting that turns a piece of already-merged code on or off **without** sending out new code. To **deploy** means to put new code onto the servers that run the live system. With a flag, you can merge and deploy an unfinished feature switched off, and switch it on later. Like a light that's wired in but not yet switched on.

**Canary** (or **staged**) **rollout** 🐤: release to a small percentage of users first, watch for trouble, then widen. Named after the canaries miners carried as an early warning of gas. What do you watch?
- **Error rate**: the share of **requests** (each time someone's app asks the server for something) that fail.
- **Latency**: how long a request takes to get an answer, usually in **milliseconds** (thousandths of a second).

Example: 1 percent of 200,000 users = 2,000 people see a bug, instead of all 200,000.

**Rollback** ⏪: returning to the previous version. Good teams **agree the rollback plan before deploying**, so nobody argues under pressure about whether things are "bad enough".

| Term | One-line why |
|---|---|
| Trunk-based development | Small, frequent merges stay close to main and are easy to combine |
| Feature flag | Merge unfinished work safely; switch on when ready |
| Canary rollout | A bug hits a few users, not everyone |
| Rollback | A quick, pre-agreed way back to safety |

You don't need to have run a canary yourself; you need to know why a team would.`,words:["trunk-based development","feature flag","deploy","canary rollout","error rate","request","latency","millisecond","rollback"],quiz:{q:"A feature is merged and deployed but switched off for everyone. Which tool makes that possible?",options:["A rollback","A canary rollout","A feature flag"],answer:2,why:"A feature flag turns merged code on or off without new code. A canary is about releasing to a small share of users; a rollback goes back to an older version."}},{emoji:"🧭",title:"Worked example, part 1: an annotated pull request",explain:{what:"An annotated, real-looking pull request description that answers all four questions: problem, approach (with a rejected alternative), testing, and where to look.",how:"Read each part and ask what work it saves the reviewer: checking the goal, raising design questions, re-testing, or hunting for the important line.",why:"Seeing a strong description with commentary gives you a template to copy, and a concrete example to describe in interviews."},body:`Let's follow one real-looking PR through review and CI. Here's the description, then why each part works.

**The PR:** "Fix duplicate rows at page boundaries in order history". 38 lines changed.

> **Problem:** Customers paging through order history see the last order of each page repeated at the top of the next page (ticket #412).
>
> **Approach:** The cursor compared with \`<=\` against the page end, so the boundary row was included in both pages. Changed to \`<\`. I considered switching to offset-based paging but rejected it because offsets skip rows when new orders arrive while someone is paging.
>
> **Testing:** Added a regression test with exactly two pages of orders that checks every order appears once. Ran the full suite locally.
>
> **Where to look:** \`cursor.py\` line 57 is the real change; the rest is the new test.

**Commentary, part by part:**

| Part | What it does for the reviewer |
|---|---|
| Problem | Describes the bug from the customer's view and links ticket #412, so the reviewer can check the fix matches the goal |
| Approach | Explains the cause (\`<=\` includes the boundary). **Offset-based paging** means "skip the first 20, show the next 20"; naming it and why it was rejected (new orders shift the count, so rows get skipped) pre-empts the obvious question |
| Testing | A regression test at the exact boundary (two full pages), plus "ran the full suite", so the reviewer knows what's covered |
| Where to look | Saves reading 38 lines to find the 1 that matters |

All four questions, answered in **under 100 words**. ✨

A **suite** here means the whole collection of tests for the project. "Ran the full suite locally" tells the reviewer the author did the CI work on their own laptop first.`,words:["offset-based paging","suite"],quiz:{q:'What does the "Where to look" line save the reviewer?',options:["Running the tests","Reading all 38 lines with equal care to find the one real change","Writing the ticket"],answer:1,why:"It points straight at line 57 and labels the rest as the new test, so the reviewer's attention goes to the risky part."}},{emoji:"💬",title:"Worked example, part 2: review, then green",explain:{what:"The review conversation and CI run for the pagination pull request, annotated.",how:"The reviewer asks a behaviour question about empty input and labels a style point as a nit; the author adds a test and a guard, renames the variable, CI goes green, and the PR is squashed and merged.",why:"It shows good reviewing (behaviour first, questions not orders, labelled nits) and good responding (prove the fix with a test), which is exactly what interviewers want to hear in a feedback story."},body:`The review comes in:

> **Reviewer:** What happens when there are zero orders? Does the cursor code handle an empty first page?
>
> **Reviewer:** nit: \`cur\` could be \`cursor\` for readability.

And the author replies:

> **Author:** Good question: an empty page returned no cursor, and the next call crashed. Added a test and a guard. Renamed as suggested.

**Commentary:**

| Moment | Why it's good |
|---|---|
| Reviewer leads with a **behaviour** question | Empty input is a classic place for bugs, and it found a real crash |
| Phrased as a **question**, not an order | Invites the author to check, rather than assuming the reviewer is right |
| Style point labelled **"nit:"** | The author knows it's optional, so it can't hold up the merge |
| Author answers with a **test**, not just a promise | The fix is now protected; "I'll be careful" protects nothing |
| A **guard** added | A small check at the top of the code that handles the empty case before anything can crash |

**Then CI runs** on the new push: lint, type check, unit tests, integration tests. All **green** ✅.

The PR is approved and merged with **"squash and merge"**, so main receives one clean commit instead of "fix", "add test", "rename cursor".

So far, textbook. But the story isn't over... 👀`,words:["guard"],quiz:{q:"The author fixed the empty-page crash. What made their reply strong?",options:["They added a test proving the fix","They argued the reviewer was wrong","They renamed the variable first"],answer:0,why:"A test protects the fix forever and proves it works. Arguing helps nobody, and the rename is just a nit."}},{emoji:"🔥",title:"Worked example, part 3: main goes red",explain:{what:"The final act of the worked example: the author's change turns main red, and they follow the drill to fix it in about five minutes.",how:"They announce it, read the log, confirm the cause is their change, reproduce it locally, choose fix forward because the fix is one line, say so, push it, and report main is green.",why:"It shows every step of the red-build drill in real words, and gives you the shape of an ownership story to tell in interviews."},body:`Twenty minutes after the merge, the integration job **on main** fails. ❌ Here's how the author handles it, step by step:

> **Author (to the team):** Main is red after my merge; looking now.
>
> *(reads the log)* The failing test is \`test_export_orders\` in the integration suite. It expects the old duplicate row in a CSV export, so my fix changed its output. It is caused by my change. Reproduced locally in one command. The fix is one line in that test's expected data, so I will fix forward rather than revert.
>
> *(five minutes later)* Pushed the fix, main is green. The export test had been written against the buggy behaviour; I added a comment there explaining why.

A **CSV export** is a download of data as a simple text file where values are separated by commas (CSV stands for *comma-separated values*), which spreadsheets can open.

**Now match it to the four-step drill:**

| Drill step | What the author did |
|---|---|
| 0. Speak up | Told the team at once: "looking now" (so nobody else wastes time) |
| 1. Read the log | Found the exact failing test and **why** it failed: it expected the old buggy duplicate |
| 1b. Is it mine? | Yes: the fix changed the export's output |
| 2. Reproduce | Ran it locally with one command |
| 3. Fix forward or revert | **Fix forward**, and said **why**: the fix is one line |
| 4. Tell the team | "Main is green", plus a comment in the test for future readers |

Total time red: about five minutes.

Notice the twist: the old test was **wrong**. It had been written against the buggy behaviour, so fixing the bug broke it. Leaving a comment explains that to the next person.

Told in an interview, this is a strong **ownership** story: specific, calm, and showing judgement. 💪`,words:["CSV"],quiz:{q:"Why did the author choose fix forward instead of revert?",options:["Reverting is never allowed on main","The fix was quick and clear: one line in the test's expected data","They wanted to avoid telling the team"],answer:1,why:"Fix forward is right when the fix is quick and obvious. If it had been unclear, reverting first would have unblocked the team sooner."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Every new engineer trips over a few of these. Now you won't:

1. **Commit messages like "fix" or "updates".** They tell future readers nothing. **Why it happens:** you're in a hurry and the change feels obvious *today*. **Fix:** write why.
2. **Force-pushing a branch someone else uses.** **Why it happens:** rebasing feels tidy. **Fix:** only rewrite your own unshared branch; otherwise merge main in, or squash at merge time.
3. **Huge pull requests.** A 2,000-line PR gets a shallow review, because nobody can hold it all in their head. **Fix:** split it into a sequence of small PRs.
4. **Descriptions that repeat the diff.** "Changed \`<=\` to \`<\`" is visible already. **Fix:** explain the problem, the reason and the testing.
5. **Reviewing style before behaviour.** Comments on names while a bug sits in the logic waste the review. **Fix:** description, tests, code; behaviour first; label nits.
6. **Re-running a red build until it passes.** It hides flaky tests and real failures. **Fix:** read the log; fix or quarantine flaky tests.
7. **Leaving main red while you investigate for an hour.** Everyone is blocked meanwhile. **Fix:** revert first if a fix isn't quick.
8. **Long-lived branches.** Weeks away from main means a painful merge. **Fix:** short-lived branches, merged often.`,quiz:{q:"A teammate's PR is 2,000 lines. What's the most helpful suggestion?",options:["Approve it quickly, since it must be important","Ask them to split it into smaller PRs that can each be reviewed properly","Only review the first 100 lines"],answer:1,why:"Huge PRs get shallow reviews and hide bugs. Splitting them makes each piece reviewable. Approving or half-reading just lets problems through."}},{emoji:"🎤",title:"How this shows up in interviews",body:`This topic appears in three places:

**1. Behavioural rounds** (questions about how you've acted in real situations):
- *"Tell me about difficult feedback"* → often a **code review** story.
- *"Tell me about something that broke"* → often a **CI or rollout** story.

Amazon's **Ownership** and **Insist on the Highest Standards** principles map directly onto these habits: fixing the red build you caused, and reviewing carefully.

**2. Project deep-dives.** *"How did your team work?"* invites two sentences on branches, PRs and CI, plus **one specific detail**, such as the regression test you added.

**3. Coding rounds.** Saying *"I'd add this as a regression test"* signals the same habit while you code.

Entry-level question banks also ask directly *"What is version control?"* and *"Which Git commands do you know?"* **Name commands you've actually used and say what they do.** Don't list ones you can't explain.

**Prepare three stories:**

| Story | Example |
|---|---|
| A review comment that improved your code | The empty-page crash the reviewer's question uncovered |
| A CI failure you diagnosed | Main red after merge; read log, reproduced, fixed forward in five minutes |
| A change you split to make it reviewable | One big feature delivered as three small PRs |

**Telling a specific story is much stronger than defining CI.**

> ❌ *"CI is a service that runs tests automatically."*
> ✅ *"After I merged a pagination fix, main went red. I read the log, saw an export test expected the old duplicate row, reproduced it locally, and fixed forward in five minutes because the fix was one line."*

The second sounds like experience. The first sounds like a textbook. 📚➡️💼`,words:["behavioural round","Insist on the Highest Standards"],quiz:{q:'Asked "how does your team use CI?", which answer is strongest?',options:["A precise textbook definition of CI",'"We use lots of tools."',"A specific story of a red build you diagnosed and fixed, with what you chose and why"],answer:2,why:"Interviewers listen for experience. A concrete story shows the habit in action; a definition only shows you've read about it."}},{emoji:"🏁",title:"Recap: a day in the life of an SDE I",body:`Here's everything you can now explain:

- 🕰️ **Git** records every change as a **commit**; teams share one **remote** repository and each keep a local copy.
- 🌿 One **short-lived branch per change**; commit messages explain **why**, because the **diff** already shows what.
- 💥 **Never force-push a branch others have pulled**: it rewrites history they already have, their copies **diverge**, and work can be lost. Your own unshared branch is fine.
- 🧹 Instead: **merge main into your branch**, or **squash and merge** at merge time; small, well-described commits reduce the need.
- 📝 A **PR description** answers: **problem**, **approach** (and what you rejected), **testing**, and **where to look**. Each part saves the reviewer work.
- 🔍 **Review** description → tests → code; behaviour first; ask **questions**, not orders; label **nits**.
- 🚨 **Red build after your change:** read the **log**, find the failing check, decide if it's yours, **reproduce**, **fix forward or revert** (and say why), tell the team.
- 🧱 A **red main blocks everyone**, so whoever broke it restores it promptly.
- 🎤 In interviews, a **specific story** beats a definition every time.

Next up: the **✅ Check** step. You'll explain these in your own words and get feedback on what you nailed. Go get it! 🎉`,quiz:{q:"Last one! Main goes red after your merge and the fix isn't obvious. What's the best sequence?",options:["Re-run, wait, re-run again","Read the log, reproduce, revert to get main green, tell the team, then fix calmly on a branch","Force-push main back to yesterday's version"],answer:1,why:"Read, reproduce, revert when the fix isn't quick, and communicate. Force-pushing main would rewrite shared history, the very thing to avoid."}}],glossary:[{term:"software",meaning:"The programs and apps that run on computers and phones."},{term:"code",meaning:"The written instructions that tell a computer what to do."},{term:"SDE I",meaning:"Short for Software Development Engineer, level 1: the entry-level engineering job title at big tech companies."},{term:"Git",meaning:"A version control tool that records every change to a project's files, who made it and why."},{term:"version control",meaning:"Keeping a full history of changes to files, so you can see who changed what and undo mistakes."},{term:"repository",meaning:"A project folder tracked by Git, including its full history. Often shortened to repo."},{term:"repo",meaning:"Short for repository: a project folder tracked by Git, with its full history."},{term:"commit",meaning:"A saved snapshot of changes with a message explaining them. A project's history is a chain of commits."},{term:"remote",meaning:"The shared copy of a repository, usually on a server, that everyone sends their work to."},{term:"server",meaning:"A computer, usually in a data centre, that stays on all the time to store things or answer requests."},{term:"GitHub",meaning:"A popular website that hosts Git repositories and pull requests for teams."},{term:"local",meaning:"On your own computer, as opposed to the shared remote copy."},{term:"branch",meaning:"A separate line of commits where you can work without affecting other people."},{term:"main",meaning:"The shared branch that holds the team's accepted, official code."},{term:"merge",meaning:"To combine the commits from one branch into another, such as your branch into main."},{term:"short-lived branch",meaning:"A branch that exists for hours or days for one change, then is merged and deleted."},{term:"diff",meaning:"The line-by-line difference between two versions of code: lines added and lines removed."},{term:"pagination",meaning:"Splitting a long list into pages, such as showing 20 results at a time."},{term:"cursor",meaning:"A bookmark that remembers where the last page ended so the next page starts in the right place."},{term:"off-by-one",meaning:"A mistake where something is one position too far or too short, such as including one item too many."},{term:"regression test",meaning:"A test written for a bug that was once fixed, so the bug cannot quietly come back."},{term:"regression",meaning:"When something that used to work breaks again after a change."},{term:"command",meaning:"An instruction typed as text for the computer to carry out."},{term:"terminal",meaning:"A text-only app where you control the computer by typing commands instead of clicking."},{term:"stage",meaning:"In Git, to choose which changes will go into your next commit."},{term:"origin",meaning:"The usual nickname Git gives to the shared remote copy of a repository."},{term:"rebase",meaning:"To lift your branch's commits and replay them on top of the newest main. It creates brand-new commits."},{term:"push",meaning:"To send your commits from your computer up to the shared remote."},{term:"pull",meaning:"To fetch other people's commits from the remote and add them to your copy."},{term:"CI",meaning:"Short for continuous integration: a service that automatically runs checks on every push and blocks merging if any fail."},{term:"job",meaning:"One set of checks inside a CI run, such as the linter or the unit tests."},{term:"build",meaning:"One whole CI run made of several jobs. It is green if all pass and red if any fail."},{term:"pipeline",meaning:"Another name for the series of jobs a CI build runs."},{term:"linter",meaning:"A tool that checks code style and common mistakes. For Python, ruff is one."},{term:"type checker",meaning:"A tool that checks values are used consistently, such as never passing text where a number is expected. For Python, mypy is one."},{term:"pytest",meaning:"A popular Python tool that finds and runs a project's tests."},{term:"test",meaning:"A small extra program that runs your code with chosen inputs and checks the answers automatically."},{term:"unit test",meaning:"A test of one small piece of code on its own, with no database or network."},{term:"integration test",meaning:"A test of pieces of code working together with real parts, such as a database."},{term:"database",meaning:"An organised store of information that software saves to and looks things up in."},{term:"container",meaning:"A sealed, throwaway mini-computer created for a task, such as running a test database, and destroyed afterwards."},{term:"staging",meaning:"A private copy of the live system used to try changes before real users see them."},{term:"green",meaning:"Slang for a build where every check passed. A build with any failure is red."},{term:"Python",meaning:"A popular programming language whose instructions read almost like English."},{term:"import",meaning:'Python word meaning "bring in this ready-made toolbox so I can use it".'},{term:"subprocess",meaning:"A Python toolbox that lets your script run other programs and see whether they succeeded."},{term:"variable",meaning:"A name that stores a value so you can use it later, like a labelled box."},{term:"list",meaning:'An ordered collection of items in square brackets, such as ["ruff", "check"].'},{term:"def",meaning:"Python word that starts a new function."},{term:"function",meaning:"A named, reusable chunk of code that takes inputs and gives back an answer, like a recipe."},{term:"for loop",meaning:"Code that repeats the same instructions once for each item in a list."},{term:"print",meaning:"Python's instruction to show text on the screen."},{term:"exit code",meaning:"The number a program reports when it finishes: 0 means success, anything else means failure."},{term:"!=",meaning:'Means "is not equal to". 1 != 0 is true.'},{term:"if",meaning:'Python word meaning "only do the indented lines below when this is true".'},{term:"return",meaning:'Python word meaning "hand this answer back and stop the function here".'},{term:"force-push",meaning:"A push that overwrites the remote branch's history with yours even though they differ."},{term:"squash",meaning:"To combine several commits into one."},{term:"diverged",meaning:"Describes two copies of a branch whose histories have split apart and no longer match."},{term:"conflict",meaning:"When two changes edit the same lines and Git cannot combine them automatically, so a person must decide."},{term:"merge commit",meaning:"A commit whose job is to join two lines of history together. It rewrites nothing."},{term:"squash and merge",meaning:"A pull request button that combines all its commits into one as it lands on main, without rewriting the shared branch."},{term:"pull request",meaning:"A request to merge your branch into main, shown as a web page where teammates read the diff and comment. Also called a PR."},{term:"ticket",meaning:"An entry in a team's to-do tracker describing one bug or request, usually with a number."},{term:"mechanical change",meaning:"A repetitive edit that needs no real thought, such as renaming something in many files."},{term:"code review",meaning:"A teammate reading your pull request to catch mistakes and suggest improvements before it merges."},{term:"reviewer",meaning:"The teammate who reads and comments on a pull request."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"approve",meaning:"In code review, to mark a pull request as ready to merge."},{term:"empty input",meaning:"When code is given nothing to work with, such as an empty list or a blank form."},{term:"boundary",meaning:"The edge of a range, such as the first or last item, or exactly the limit."},{term:"nit",meaning:"Short for nitpick: a minor review comment, usually about style, that should not block merging."},{term:"log",meaning:"The text record a program writes about what it is doing, used to investigate problems."},{term:"reproduce",meaning:"To make a failure happen again on purpose, usually on your own computer, so you can study and fix it."},{term:"fix forward",meaning:"To fix a problem with a new corrective commit instead of undoing the change."},{term:"revert",meaning:"To add a new commit that undoes an earlier commit."},{term:"flaky test",meaning:"A test that sometimes passes and sometimes fails without any change to the code."},{term:"quarantine",meaning:"To move a flaky test out of the set that can block merging while someone repairs it."},{term:"trunk-based development",meaning:"A way of working where everyone merges into main (the trunk) frequently and branches last only hours or days."},{term:"feature flag",meaning:"A setting that turns already-merged code on or off without sending out new code."},{term:"deploy",meaning:"To put new code onto the servers that run the live system."},{term:"canary rollout",meaning:"Releasing to a small percentage of users first, watching for errors, then widening. Also called a staged rollout."},{term:"error rate",meaning:"The share of requests that fail, such as 2 out of 1,000."},{term:"request",meaning:"One message from a user's app or browser asking a server for something."},{term:"latency",meaning:"How long a request takes to get an answer."},{term:"millisecond",meaning:"One thousandth of a second, written ms."},{term:"rollback",meaning:"Returning to the previous version after a bad release."},{term:"offset-based paging",meaning:'Fetching a page by skipping a count of rows, such as "skip 20, show the next 20".'},{term:"suite",meaning:"The whole collection of tests for a project."},{term:"guard",meaning:"A small check at the start of some code that handles a special case, such as empty input, before it can cause a crash."},{term:"CSV",meaning:"Short for comma-separated values: a simple text file of data with values separated by commas, which spreadsheets can open."},{term:"Insist on the Highest Standards",meaning:"The name of one of Amazon's principles for how its people should work. This lesson links it to reviewing code carefully."},{term:"behavioural round",meaning:'An interview round with questions about how you acted in real past situations, such as "tell me about a time...".'}]};export{e as default};
