import{j as e}from"./index-CYdNdmMN.js";import{M as t}from"./Markdown-C6hHD3cQ.js";const n=`# What makes a graduate ready for software engineer and data analyst interviews at Google, Meta, Amazon, Microsoft, Apple and the Fortune 500

*Research write-up for the interview-prep study app. Written 1 December 2026. Anchored on Mupiwa's advice from the Zoom call of 23 November 2026 [1][2]. Sources are numbered and listed in section 11.*

## 1. Executive summary

Mupiwa's five points hold up against everything the public record says about how these companies hire. Every company we looked at still runs timed coding rounds on data structures and algorithms, grades them on communication, problem solving, code quality and verification, and expects the candidate to state time and space complexity [4][25][28][31][41]. Behavioural rounds are not a formality: Meta scores eight named signals and a failed behavioural round is a no-hire [29][30]; Amazon builds every interview around its 16 Leadership Principles and puts a trained Bar Raiser on entry-level SDE loops [34][35][38]; one Google guide reports a candidate with perfect coding scores rejected on the Googleyness and Leadership round [25].

Three things are clearer from the evidence than from the call. First, a full system design round is unusual for a new grad at Google (L3) and Meta (E3), but design thinking still appears as scale follow-ups on resume projects, in Microsoft's prep list, in Apple's team loops and in Amazon's SDE topic list [10][24][31][36][41][45]. Mupiwa's framing, a skeleton of a URL shortener plus depth on one part, matches what Hello Interview describes as the mid-level bar for that exact problem [11]. Second, the data analyst bar is a different exam: SQL to window-function depth is the pass/fail filter, then statistics and experiment design, product and metric sense, case studies and a behavioural round, with pandas optional at some employers [37][49][50][54][55]. Third, AI coding tools are now part of the interview itself. Meta is rolling out a 60-minute AI-assisted coding round to all SWE roles in 2026, Google is piloting a Gemini-assisted code comprehension round for junior and mid-level roles, while Amazon disqualifies candidates who use AI during interviews and Microsoft forbids it unless permitted [26][30][31][39][40]. Policy is company-specific and changes often.

The market is hard but not closed. Recent-grad unemployment sat near 5.6 percent through mid-2026 and computer science was among the highest-unemployment majors [60], yet several large employers restarted junior hiring in 2025-2026 and juniors with production-ready projects and strong AI-tool skills get recruiter outreach [58][59]. The 8-week, 29-unit plan covers every graded dimension we found; section 10 maps each finding to a unit.

## 2. What Mupiwa said and why it matches the evidence

Mupiwa made five points in a 16-minute call [1][2]:

1. **CS fundamentals are non-negotiable.** Pick the right data structure rather than brute-forcing with a list, know the main algorithms, and analyse runtime and space, including what happens when 1,000 rows becomes a billion.
2. **High-level system design.** Know the core components and how they fit, sketch a URL shortener, and expect to be drilled on one specific area.
3. **The resume will be grilled.** Every project must be explainable in depth, with scale numbers and an answer to "make this work for 100 million users".
4. **Conduct.** Clarify first (you cannot build "a website like Facebook" from one sentence), think aloud, explain trade-offs, test with cases that break the program (division by zero, empty arrays), and state complexity.
5. **Be familiar with AI coding tools** such as Copilot and Claude Code.

Each point maps onto something explicitly graded. Google's structured interviewing guide names role-related knowledge, problem solving and leadership as attributes scored against shared rubrics [23]; a Google new-grad guide lists the coding rubric as communication, problem solving, coding and verification [25]. Meta's blog says interviewers care how you approach the problem, not only whether you reach the answer [28]. Microsoft tells candidates to clarify, plan, and test for boundaries and corner cases [41]. Amazon's SDE topic list opens with data structures and algorithms and includes distributed computing [36]. Mupiwa's "100 million users" question is a textbook scaling follow-up: Hello Interview's Bit.ly breakdown uses 1 billion URLs and 100 million daily users as its targets [11].

Where the evidence refines the advice: entry-level loops at Google and Meta usually have no dedicated design round [10][24][31], so the design units are sized as a developer-track module with the URL shortener as the worked example, not a senior-style course. On AI tools, the evidence goes further than "be familiar": at Meta and in Google's pilot, using the tool well is itself the graded skill [26][31].

## 3. The software engineer new-grad bar

### 3.1 Coding

The bar is LeetCode medium, often two problems in 35 to 45 minutes. Meta's screen is 35 minutes of coding on two problems covering algorithms, data structures, recursion and binary trees [28]; Prepfully reports E3 onsite rounds of 45 minutes with two medium-to-hard problems where you dry-run your own code because the interviewer will not compile it [31]. Google's L3-L4 onsite is four data structures and algorithms rounds plus one Googleyness and Leadership round, each 45 minutes [24]; another guide reports three coding rounds, one Googleyness round and sometimes a project deep-dive [25]. Microsoft runs a 45-minute problem-solving round and wants clean, bug-free code in a language you are strong in, no pseudocode [41]. Apple's final loop has two or three coding rounds of 45 to 60 minutes, often multi-part [45].

The pattern vocabulary the app uses is the NeetCode roadmap: arrays and hashing, two pointers, stack, binary search, sliding window, linked lists, trees, tries, heaps, backtracking, graphs, dynamic programming, greedy, intervals, maths and bit manipulation, 150 problems in all [3]. Microsoft's own list is nearly identical and adds recursion and at least one n log n sort [41]. Candidate reports mention tree traversals, BFS, prefix sums, DP and tries at Google and an LRU cache at Microsoft [25][43][44]. Mupiwa's example of choosing a hash map or tree over a list is the whole game at this level.

### 3.2 Complexity

Every company asks for it. Microsoft says to explain complexity in big O [41]; Google's rubric scores complexity articulation and time to the optimal solution [25]; Meta tells candidates to review Big-O [28]; CodePath's UMPIRE method ends every problem with an Evaluate step stating time and space [13]. The Big-O cheat sheet and MIT 6.006 remain the standard references [6][7]. Mupiwa's "what happens at a billion rows" is the right mental model: know when O(n log n) or O(n) is required and when memory, not time, is what breaks.

### 3.3 System design expectations for new grads

A dedicated design round is unlikely at Google L3 and Meta E3 but design questions still appear. Levels.fyi lists Google's L3-L4 onsite as four coding plus one behavioural round, with design starting at L5 [24]; Simplify says design generally starts at L4 [25]; Prepfully states Meta E3 has no design round [31]. Hello Interview says entry-level roles usually skip the design interview and mid-level candidates should cover the basics without great depth [10]; Pragmatic Engineer says design matters most at senior and above [12].

Design still matters in four ways. Microsoft's prep page lists distributed systems, resiliency, replication, CAP and partitioning [41]; Apple's loops include a team-scoped design round [45]; Amazon's SDE topics include distributed computing and object-oriented design [36]; and any project deep-dive can turn into "how would this scale", which is Mupiwa's point. The right preparation is the mid-level bar Hello Interview describes for Bit.ly: a working create-and-redirect design, awareness that short codes must be unique with one reasonable generation approach, the 302 versus 301 choice, basic indexing, and recognising that caching helps reads [11]. The senior bar (weighing hashing against counters unprompted, cache invalidation, separate read and write services) is nice to know, not required. The System Design Primer and ByteByteGo supply the vocabulary, and Design Gurus' list confirms the URL shortener is among the most common prompts [8][9][14].

### 3.4 Behavioural

Behavioural rounds eliminate candidates. Meta grades motivation, proactivity, working in unstructured environments, perseverance, conflict resolution, empathy, growth and communication; a junior is hired with positive signals on nearly all eight [29], and a failed round is a No Hire with no retake [30]. Prepfully reports Meta's rubric was updated in mid-2026 to add AI-driven impact and continuous AI learning; treat this as unconfirmed [31]. Amazon asks two or three past-experience questions per interview and scores them against the Leadership Principles using STAR [37]. Google names leadership as a scored attribute [23], and Simplify reports a perfect-coding candidate rejected because the Googleyness round lacked structure and impact [25]; it also relays recruiter debriefs saying behavioural rounds now eliminate more candidates than coding, a claim with no formal source [59]. The Tech Interview Handbook behavioural guide and STAR are the standard preparation [5].

## 4. The data analyst bar

### 4.1 SQL

SQL is the filter. One 2026 guide calls the SQL round pass/fail at most companies [50]; another describes a timed SQL challenge as the usual technical screen, with concept questions such as RANK versus DENSE_RANK appearing as early as the recruiter call [49]. Expected depth: joins and the INNER versus LEFT choice, subqueries, CTEs, GROUP BY with HAVING, CASE, date functions, and window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, running totals) [49][50]. Typical tasks: monthly retention with a self-join, duplicate deletion with ROW_NUMBER, per-user running totals [50]. Meta's analytics SQL rounds focus on aggregation, subqueries, conditional logic, joins and dates, and reportedly exclude window functions [55]. Interviewers grade logical structure, efficiency, readability and whether you explain assumptions aloud [55]. Mupiwa's "think aloud" rule applies to SQL as much as to Python.

### 4.2 Statistics and probability

Statistics is expected even without a formal statistics round [49]. Recurring topics: hypothesis testing, what p-values do and do not mean, confidence intervals explained to a non-expert, Type I and II errors, statistical versus practical significance, sample size and power, distributions, regression and Bayes' theorem [49][50][54][55]. Amazon lists statistics first in what it evaluates for Business Intelligence Engineers [37]. Google's analyst loop covers SQL, Excel and statistics together [54].

### 4.3 Experimentation and A/B testing

A/B testing sits inside product-sense rounds as well as statistics rounds [51]. Interviewers probe: the hypothesis and a primary metric plus guardrails; sample size as a function of significance level, power, baseline rate and minimum detectable effect, with the rule of thumb n ≈ 16 σ² / δ² at α = 0.05 and 80 percent power [51][52]; duration covering at least one weekly cycle and usually two weeks [52]; and pitfalls such as peeking, multiple comparisons (Bonferroni, Holm, Benjamini-Hochberg), novelty effects, and interference, where network effects make a test underestimate the lift and shared marketplace supply makes it overestimate [49][51][52]. Meta's analytics loop asks about unit versus cluster randomisation, difference-in-differences and causal inference [55].

### 4.4 Product sense and metrics

Product-sense rounds ask you to define success metrics, diagnose a metric drop, or decide whether to launch. Google examples: measuring checkout rates for an online flower shop, which metrics decide whether a notification is worth sending [54]. Meta examples: adding group calls to Messenger, investigating a 10 percent drop in daily post views [55]. The graded skills are problem framing, metric selection, experiment design and causal reasoning; one guide calls the case rounds the most important part of Meta's loop [55]. A sound structure for a drop: confirm the signal, segment by source, device, geography and page, correlate with deploys and campaigns, test hypotheses, state the likely cause with confidence [50].

### 4.5 Pandas and Python

Python and pandas are a possible requirement, not a universal one [49]. Where asked: Series versus DataFrame, loc versus iloc, missing values (dropna, fillna, interpolate), groupby with agg, merge versus join versus concat and the join types, pivot_table and melt, vectorised operations over loops [53]. Some Google analyst teams include live Python coding [54]. For Kudzai this is consolidation, which is why it is a week 5 unit.

### 4.6 Case studies and storytelling

Business cases and take-homes are common and sometimes decisive: one guide names Uber, Shopify and TikTok as treating the take-home as the deciding round, with four to seven days to complete and grading on rigour, structure, data-driven recommendations and visual storytelling [49]. Behavioural answers should take the shape decision, data, recommendation, outcome [50], from a bank of five to eight stories covering leading a project, resolving conflict, fixing a data error, a tough call and influencing without authority [49].

## 5. Company by company

| Company | Screen | Loop for a new grad | Design at entry level | Behavioural | AI policy (late 2026) | Decision |
|---|---|---|---|---|---|---|
| Google (L3) | Online assessment reported; 45-min phone coding [24][25] | 4 to 5 rounds, 3 to 4 coding, 1 Googleyness and Leadership, sometimes a project deep-dive [24][25] | No; starts around L4-L5 [24][25] | Scored, STAR [23][25] | Gemini-assisted pilot for junior/mid roles; at least one in-person round returning [26][27] | Hiring committee, then team match [24] |
| Meta (E3) | Recruiter call, proctored OA, 45-min screen with 2 problems [28][31] | Coding (2 rounds, one often AI-enabled, 60 min), behavioural [30][31] | No at E3 [31] | Eight signals; fail is No Hire [29][30] | AI-assisted round piloted Oct 2025, all SWE roles in 2026 [30][31][32] | Hiring committee sets level; team match [31] |
| Amazon (SDE I / L4) | Online assessment, then loop [61] | Several interviews mixing coding and Leadership Principles; Bar Raiser from another team [35][38] | Light; OOD and distributed computing in topic list [36] | Every interview, 16 LPs, STAR [34][37] | AI use during interviews can disqualify [39] | Debrief led by Bar Raiser [35][38] |
| Microsoft (59/60) | Recruiter screen; some teams a hiring manager call [42][44] | 2 to 4 conversations up to an hour, all virtual for early career; coding, project walkthrough, "as-appropriate" leader round [40][42][43][44] | Sometimes; design in prep list [41] | Woven into rounds; growth mindset [43][44] | Own skills without assistance unless permitted; AI fine for prep [40] | As-appropriate interviewer has veto [43][44] |
| Apple | Recruiter or hiring manager; some teams take-home; 45-min screen [45] | About 6 interviews over 2+ days: 2-3 coding, debugging, design, 1-2 behavioural [45] | Yes, team-scoped [45] | "Why Apple", ownership [45] | Team-dependent; some AI-assisted rounds [45] | Team debrief; 4 to 8 weeks [45] |
| Fortune 500 (non-tech) | Recorded HireVue, often with a coding exercise or games [46][47] | Phone screen, one technical round, hiring manager or panel [46] | Rare | STAR, teamwork, problem-solving [47][48] | Varies by posting | Hiring manager |

**Google.** Hiring rests on structured interviewing: the same vetted questions per role, written feedback, rubrics describing poor through outstanding answers, and interviewer calibration, which Google says predicted job performance better than unstructured interviews [23]. Interviewers rate from Strong Hire to Strong No Hire; a hiring committee of senior engineers who did not meet the candidate reviews the packet; team matching follows; four to six weeks is typical [24][25]. Two 2025-2026 changes: Sundar Pichai said in June 2025 that Google would add at least one in-person round, and interviewing.io reported a pilot of two virtual rounds then three or four in person [18][27]; and an internal document reported by Business Insider describes a pilot "human-led, AI-assisted" code comprehension round using Gemini for junior and mid-level roles, graded on prompt quality, output validation and debugging, with reliance on the AI without understanding marked down [26]. Both are pilots; ask the recruiter which format applies.

**Meta.** Meta's blog tells candidates to practise in a plain editor, think aloud, get a working solution before optimising, and use STAR with honest accounts of setbacks [28]. The AI-enabled round is a 60-minute multi-file exercise moving from code understanding to a bug fix or feature to optimisation, graded on how you direct the AI and verify its output [30][31]. Meta confirmed the pilot in July 2025, arguing it mirrors real work and makes LLM cheating less effective [32][33].

**Amazon.** The 16 Leadership Principles, from Customer Obsession and Ownership through Dive Deep, Have Backbone and Deliver Results, are the backbone of every interview [34]. A Bar Raiser from outside the hiring team upholds them, ensures every interviewer takes part in the debrief, and helps write questions tied to the principles [35]; Fortune reported in August 2024 that Amazon reinstated Bar Raisers on SDE-1 loops to improve entry-level hire quality [38]. For university data roles (Business Intelligence Engineer), the full-time process is one 45-to-60-minute interview then three or four more, evaluating statistics, SQL, working with ambiguous data and translating business needs into data, with two or three STAR questions per interview [37]. Recruiter guidelines reported in February 2025 say candidates found using AI during interviews can be disqualified [39].

**Microsoft.** Early-career hiring is an initial interview and, if selected, a final interview, all virtual [42], typically two to four conversations of up to an hour [40]. Loops are team-specific; guides describe a technical screen opening with a behavioural warm-up, two coding rounds, a hiring-manager project walkthrough and an "as-appropriate" round with a director who has veto power [43][44]. Entry-level SDE maps to levels 59 and 60 [43]. On AI: use it for preparation, but demonstrate your own skills without outside assistance unless explicitly permitted [40]; one guide lists using an LLM on a coding problem among disqualifiers [44].

**Apple.** Apple publishes no standard loop and each team writes its own questions, so the recruiter's description is the authority [45]. Interviewers weigh depth on past projects including architecture and measurable impact, methodical debugging, and a specific answer to "Why Apple?"; some teams run a debugging round on a large unfamiliar file and some an AI-assisted coding round [45].

**Fortune 500 generally.** Large non-tech employers typically screen with a recorded HireVue of fixed behavioural questions, sometimes with a coding exercise and competency games, then a hiring-manager interview; Ascensus, for example, evaluates learning ability, problem-solving, dependability and teamwork [46][47]. NACE's Job Outlook 2026 puts problem-solving, teamwork and written communication at the top of what employers want, at roughly 88, 81 and 77 percent of respondents in career-centre summaries [48]. The technical bar is lower than big tech; the communication bar is the same or higher.

**Hiring bars and timelines.** The New York Fed reported recent-graduate unemployment near 5.6 percent and underemployment of 42 percent through the second quarter of 2026, with computer science around 7 percent unemployment and among the four or five highest majors, though CS underemployment stays under 20 percent [60]. Pragmatic Engineer's 2026 series, drawing on Live Data Technologies data, reported recent grads at roughly one in ten engineering hires at larger companies in 2025, down from nearly three in ten in 2023; the detail is paywalled, so treat the ratio as reported rather than verified [62]. The same publication documents a partial rebound: Netflix hiring new grads for the first time in decades, Cloudflare planning 1,111 interns in 2026, and recruiters favouring juniors with production-ready projects and strong AI-tool skills [58]. Simplify's calendar: big-tech requisitions open June to August, prestige roles fill September to November, mid-tier companies and Series B/C startups open December to February; targeted applications with referrals convert to first interviews at 8 to 15 percent versus under 2 percent for cold applications [59]. For a plan starting 1 December 2026, December to February is the realistic window.

## 6. Interview conduct that gets graded

The conduct Mupiwa described is the rubric. Google grades communication, problem solving, coding and verification [25]; Meta grades problem solving, coding quality, verification and communication [31]; Hello Interview's design rubric is problem navigation, solution design, technical excellence, and communication [10]. The Tech Interview Handbook cheatsheet turns this into steps: paraphrase the problem and ask two or three clarifying questions about assumptions, input size and edge formats; walk a small example; outline approaches with trade-offs and complexity and get a go-ahead before coding; narrate while writing clean code; then scan for off-by-one errors, trace edge cases, restate complexity and discuss improvements [4]. CodePath's UMPIRE (Understand, Match, Plan, Implement, Review, Evaluate) is the same loop, and its Review step says to debug as if a bug exists [13].

Company pages agree: Meta says think out loud, working solution first, find your own bugs [28]; Microsoft says clarify, plan, test before declaring done [41]; Amazon says practise outside an IDE [36]. A Microsoft guide adds that managers have rejected skilled coders who showed more ego than curiosity, and that diving into code without discussing trade-offs is a common disqualifier [44].

Two conduct points are new since 2024. Interviewers probe reasoning harder because of AI cheating: an October 2025 survey of 67 mostly FAANG interviewers found 58 percent had changed the kinds of questions they ask (variants, open-ended, multi-part) and now test adaptability to new constraints, while verbatim LeetCode problems are considered easy to cheat on [18]. And where AI is allowed, the graded skill is how you direct and check the model, not the code it types [19][26][31]. Both reward the habits Mupiwa described: understand, explain, test.

Practice tools: Google's free Interview Warmup for spoken answers [16], Pramp for peer coding mocks [17], interviewing.io for anonymous practice with engineers [18], and the mock Mupiwa offered [1][2].

## 7. Resume defence

Every company grills the resume. Meta tells candidates to know their resume and back answers with concrete examples [28]. Apple wants depth on past projects including architecture and measurable impact [45]. Microsoft's hiring-manager round is a start-to-finish project walkthrough covering technical challenges, business impact and collaboration [44]. Amazon evaluates Leadership Principles through past experiences, Google sometimes adds a project deep-dive, and Google's AI-pilot document says the Googleyness round will add a design conversation based on past work [25][26][37].

Exponent's guidance on impact matches Mupiwa's "what is the traffic" question: without metrics, interviewers cannot judge scope or scale; one solid impact statement per project is enough; estimates are acceptable; very small numbers make work sound insignificant, so frame scope instead; and listing tasks without the why reads as grunt work [15]. Each resume line therefore needs: the problem and who had it, the architecture and your component, the scale it actually served, one quantified result, what went wrong, and a prepared "100 million users" answer naming the bottleneck and the first two changes (for an analytics pipeline: partition and index the store, move batch work to incremental, cache hot reads) [11][15]. Kudzai's graph data science work is a strength here because graph algorithms and their complexity are exactly what interviewers probe.

## 8. SDLC and engineering practice questions

Entry-level loops include process questions. Indeed's bank asks for the phases of the software development life cycle, familiarity with agile, what version control systems are and which commands you know, how you debug and test, coding best practices, documentation and team-project challenges [56]. A larger SDLC bank labels the fresher-level questions as handling unclear or changing requirements, critical bugs before release, why deployment is not the final step, and understanding an existing project, while CI/CD, code review and technical debt are tagged for experienced candidates [57]. Microsoft expects you to test your own code for security, stress, boundaries and error conditions [41]. Apple's debugging round hands you a large unfamiliar file [45], and Meta's AI-enabled round starts with code understanding and a bug fix [31], so reading and fixing someone else's code is now tested.

For a new grad the depth is conceptual: requirements, agile and Scrum, Git branching and pull requests, code review, the testing pyramid and TDD, CI/CD, deployment and rollback, monitoring, documentation, with tools named rather than operated [56][57]. Recruiters favour juniors whose projects are production-ready [58], so the SDLC unit doubles as resume material.

## 9. AI coding tools: what to know and what is allowed

**What is allowed varies and changes quickly.** Meta: AI-assisted round piloted from October 2025, rolling out to all SWE roles in 2026, replacing one standard coding round at E6 and below [18][30][31]. Google: a Gemini pilot for junior and mid-level roles, plus the return of at least one in-person round [26][27]. Amazon: AI use during interviews can disqualify [39]. Microsoft: AI for preparation only unless explicitly permitted [40]. Apple: team-dependent [45]. Anthropic bans AI during interviews and take-homes [18]. In the October 2025 survey, no FAANG-adjacent respondent said AI had meaningfully changed their process yet, versus 67 percent at startups, and 75 percent believed AI lets weaker candidates pass, which is why fundamentals are tested harder [18]. The rule for the app: default to no AI in mocks, with a separate AI-enabled mock mode mirroring Meta's format.

**What is graded when AI is allowed.** Meta's round moves through code understanding, a bug fix or feature, and optimisation; you are judged on directing the AI and checking its output, and one guide advises against asking the AI for complexity analysis [31]. Google's pilot grades prompt engineering, output validation and debugging, and penalises reliance without understanding [26]. techinterview.org puts it in one line: the score comes from how you direct and check the model [19]. Meta's behavioural round also asks how you use AI in your engineering work [31].

**What to know about the tools.** Three categories: editor autocomplete and chat (GitHub Copilot) [21], an AI-native editor (Cursor) [22], and an agentic terminal tool that reads a codebase, edits files, runs commands and works with git (Claude Code) [20]; techinterview.org describes Claude Code as slower per turn but doing more per turn [19]. A new grad should be able to explain their workflow (plan, prompt with context, review the diff, run tests, never merge unread code), the failure modes (confident wrong answers, hallucinated APIs, subtle bugs), and how they verify output. The public company that resumed junior hiring did so partly because of unreviewed AI-generated code [58], the best argument for Mupiwa's "test with breaking cases" habit.

## 10. How this maps to the 29 study units and the 8-week plan

The plan is 3 hours on weekdays and 5 at weekends, 60/40 developer to analyst by default, with a weekly boss mock that gates the next week [2]. Each unit cites the findings that justify it.

| # | Unit | Track, week | Evidence it is graded |
|---|---|---|---|
| 1 | arrays-strings | core, W1 | First NeetCode node; Microsoft and Amazon lists [3][36][41] |
| 2 | big-o-analysis | core, W1 | Complexity scored at Google, Meta, Microsoft [6][7][25][28][41] |
| 3 | hashing | core, W1 | Mupiwa's hash-map-over-list example; Microsoft list [1][41] |
| 4 | interview-conduct | core, W1 | Communication and verification are rubric items [4][13][25][31] |
| 5 | two-pointers-sliding-window | core, W1 | Core NeetCode patterns at medium level [3][28][31] |
| 6 | stacks-queues | core, W1 | Microsoft and Amazon lists [36][41] |
| 7 | linked-lists | core, W2 | Microsoft topics; LRU cache reported [41][43][44] |
| 8 | binary-search-sorting | core, W2 | Microsoft requires an n log n sort explained [41] |
| 9 | trees | core, W2 | Meta screen names binary trees; Google traversals [25][28] |
| 10 | heaps | core, W3 | NeetCode roadmap [3] |
| 11 | graphs | core, W3 | BFS/DFS at Meta and Microsoft; Kudzai's strength [28][44] |
| 12 | resume-star | core, W3 | Resume grilled everywhere; LPs with STAR; impact guidance [15][28][37][45] |
| 13 | backtracking | core, W4 | Recursion in Meta and Microsoft lists [3][28][41] |
| 14 | dynamic-programming | core, W4 | Reported at Google and Microsoft [25][44] |
| 15 | tries-intervals-bits (light) | core, W5 | Tries in Microsoft list and Google reports; light by frequency [3][25][41] |
| 16 | sdlc | core, W5 | Entry-level SDLC, agile, Git, testing questions [56][57][58] |
| 17 | ai-tools | core, W6 | Meta and Google AI rounds; Amazon and Microsoft bans [19][26][31][39][40] |
| 18 | company-prep | core, W7 | Section 5 loops, policies, timelines [24][28][34][40][45] |
| 19 | system-design-fundamentals | developer, W3 | Rare at L3/E3 but present at Microsoft, Apple, Amazon and as scale follow-ups [8][9][10][36][41][45] |
| 20 | testing-debugging | developer, W5 | Verification scored; Apple debugging; Meta bug fix [31][41][45] |
| 21 | design-worked-examples | developer, W5 | URL shortener to the mid-level bar [1][11][14] |
| 22 | oop-low-level-design (light) | developer, W6 | OOD in Amazon topic list [36] |
| 23 | computing-basics (light) | developer, W6 | OS, databases, networking in Amazon and Microsoft lists [36][41] |
| 24 | sql | analyst, W1 | Pass/fail filter to window-function depth [49][50][55] |
| 25 | statistics-probability | analyst, W3 | Expected without a stats round; first in Amazon BIE evaluation [37][49][54] |
| 26 | experimentation-ab | analyst, W5 | Sample size, power, duration, interference [51][52][55] |
| 27 | pandas | analyst, W5 | Optional but tested at some employers [49][53][54] |
| 28 | metrics-product-sense | analyst, W6 | Metric definition and drop diagnosis at Google and Meta [50][54][55] |
| 29 | case-studies-storytelling | analyst, W7 | Take-homes decisive at some firms; story structure [49][50] |

**Week shape against the evidence.** Weeks 1-2 front-load data structures, Big-O, SQL and conduct because those are the pass/fail filters in both tracks [25][31][50]. Week 3 adds graphs, heaps, resume defence and design fundamentals so the first full mock carries scale numbers [11][15]. Weeks 4-5 cover harder patterns, the URL shortener, SDLC, testing, statistics and experimentation. Week 6 is AI tools, product sense and the light developer units, so AI-enabled mocks follow a no-AI baseline [18][31]. Week 7 is company personas: Google's structured rounds, Meta's eight signals and AI round, Amazon's 16 principles with a STAR bank, Microsoft's project walkthrough, Apple's "Why Apple", a Fortune 500 HireVue rehearsal [23][29][34][44][45][46]. Week 8 is weak spots, final mocks including Mupiwa's, and rest, landing in the December-to-February window when mid-tier postings open [59].

**Uncertainty to carry into the app.** AI policy and in-person formats should be stored as per-company notes with a last-checked date, because both changed within 2025 and rest on pilots and reporting rather than published policy [18][26][27][32][39]. Apple has no standard loop, so the Apple persona should ask what the recruiter said. Frequency claims such as behavioural eliminating more than coding come from prep vendors and recruiter anecdotes, not published data [49][59].

## 11. Sources

1. Mupiwa, Zoom call transcript, 23 Nov 2026. Local file \`docs/mupiwa-transcript-2026-11-23.txt\`. Primary anchor for the five points.
2. Interview Prep handoff, sections 2 and 3. Local file \`docs/HANDOFF.md\`. Summary of Mupiwa's advice and plan decisions.
3. NeetCode Roadmap and NeetCode 150. NeetCode. https://neetcode.io/roadmap. Pattern order used by units 1-15.
4. Coding Interview Cheatsheet. Tech Interview Handbook. https://www.techinterviewhandbook.org/coding-interview-cheatsheet/. Conduct steps before, during and after.
5. Behavioral Interview Guide. Tech Interview Handbook. https://www.techinterviewhandbook.org/behavioral-interview/. STAR and story banks.
6. Big-O Cheat Sheet. bigocheatsheet.com. https://www.bigocheatsheet.com/. Complexity reference.
7. 6.006 Introduction to Algorithms, Spring 2020. MIT OpenCourseWare. https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/. Algorithms foundation.
8. System Design Primer. Donne Martin, GitHub. https://github.com/donnemartin/system-design-primer. Design fundamentals reference.
9. System Design 101. ByteByteGo, GitHub. https://github.com/ByteByteGoHq/system-design-101. Visual design concepts.
10. System Design in a Hurry: Introduction. Hello Interview. https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction. Level expectations and design rubric.
11. Design Bit.ly problem breakdown. Hello Interview. https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly. Scale numbers; mid-level versus senior bar.
12. Preparing for the Systems Design and Coding Interviews. Gergely Orosz, The Pragmatic Engineer. https://blog.pragmaticengineer.com/preparing-for-the-systems-design-and-coding-interviews/. Design weighting by level.
13. UMPIRE Interview Strategy. CodePath Guides. https://guides.codepath.org/compsci/UMPIRE-Interview-Strategy. Six-step problem method.
14. System Design Interview Questions. Design Gurus. https://designgurus.io/blog/system-design-interview-questions. Common prompts including URL shortener.
15. Demonstrating Impact, Engineering Behavioral course. Exponent. https://www.tryexponent.com/courses/eng-behavioral/demonstrating-impact. Quantifying past projects.
16. Interview Warmup. Grow with Google. https://grow.google/interview-warmup. Free spoken-answer practice.
17. Pramp. https://www.pramp.com/. Peer mock interviews.
18. How is AI changing interview processes? interviewing.io, updated Oct 2025. https://interviewing.io/blog/how-is-ai-changing-interview-processes-not-much-and-a-whole-lot. Interviewer survey on AI, question changes, Google in-person pilot.
19. AI Coding Assistants: Cursor, Copilot, Claude Code in 2026. techinterview.org. https://www.techinterview.org/post/3233475093/ai-coding-assistants-2026-comparison/. Tool comparison; what is graded with AI allowed.
20. Claude Code Overview. Anthropic. https://code.claude.com/docs/en/overview. What the agentic tool does.
21. GitHub Copilot documentation. GitHub. https://docs.github.com/en/copilot. Autocomplete and chat reference.
22. Cursor documentation. Cursor. https://docs.cursor.com/. AI-native editor reference.
23. A Guide to Structured Interviewing. Google re:Work, Mar 2026. https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices. Google's rubrics and scored attributes.
24. Google's Interview Process for Software Engineers. Levels.fyi. https://www.levels.fyi/blog/google-software-engineer-interview-process.html. Rounds by level, rating scale, hiring committee, team match.
25. Google SWE Interview Guide for New Grads 2027. Simplify. https://simplify.jobs/blog/google-new-grad-swe-interview-guide. L3 loop, coding rubric, Googleyness round.
26. Google's AI Coding Interview. Aced (formerly Exponent). https://www.aced.io/blog/google-ai-coding-interview. Gemini-assisted pilot as reported from an internal document.
27. Google and McKinsey bring back in-person interviews. Entrepreneur, 18 Aug 2025. https://www.entrepreneur.com/business-news/google-mckinsey-reintroduce-in-person-interviews-due-to-ai/496041. Pichai on in-person rounds.
28. Preparing for your software engineering interview at Meta. Meta Careers blog. https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/. Official screen and loop description.
29. How software engineering behavioral interviews are evaluated at Meta. interviewing.io. https://interviewing.io/blog/how-software-engineering-behavioral-interviews-are-evaluated-meta. Eight behavioural signals.
30. Meta Interview Questions and Process. interviewing.io. https://interviewing.io/meta-interview-questions. AI-assisted round rollout, grading.
31. Meta Software Engineer Interview Guide. Prepfully. https://prepfully.com/interview-guides/meta-software-engineer. E3 rounds, AI-enabled round, rubric terms.
32. Meta will let some job candidates use AI in their coding interviews. Business Insider via AOL, 29 Jul 2025. https://www.aol.com/meta-let-job-candidates-ai-160303820.html. Meta's internal post; Amazon and Anthropic contrast.
33. AI in the interview is not cheating, according to Meta. CoderPad, 30 Oct 2025. https://coderpad.io/blog/hiring-developers/ai-in-the-interview-is-not-cheating-it-is-the-job-according-to-meta/. Meta's rationale.
34. Leadership Principles. Amazon. https://atoz.amazon/en-us/discover/leadership-principles (redirect from amazon.jobs). The 16 principles.
35. How Amazon hires: Bar Raisers. About Amazon. https://www.aboutamazon.com/working-at-amazon/how-amazon-hires. Bar Raiser role.
36. Software Development Topics. Amazon. https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics. SDE topic list.
37. University Data Roles interview prep. Amazon. https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/university/data. BIE process, STAR, evaluation.
38. Amazon reinstates Bar Raisers for entry-level SDE interviews. Fortune, 7 Aug 2024. https://fortune.com/2024/08/07/amazon-bar-raisers-entry-level-interview-hiring-procedure/. SDE-1 loop change.
39. Amazon bans AI tools during job interviews. ITPro, reporting Business Insider, Feb 2025. https://www.itpro.com/business/careers-and-training/amazon-bans-ai-tools-during-job-interviews. Recruiter guidelines on AI.
40. Hiring Tips. Microsoft Careers. https://careers.microsoft.com/v2/global/en/hiring-tips. Stages, 2 to 4 conversations, AI policy.
41. Technical Interviewing. Microsoft Careers. https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html. Prep topics; what interviewers look for.
42. Student Interviewing. Microsoft Careers. https://careers.microsoft.com/v2/global/en/hiring-tips/student-interviewing. Two-stage virtual early-career process.
43. How to Ace Microsoft's Hiring Process. Levels.fyi. https://www.levels.fyi/blog/ace-microsoft-hiring.html. Levels 59-60, as-appropriate round.
44. Microsoft Entry-Level Software Engineer Interview. Aced. https://www.aced.io/guides/microsoft-entry-level-software-engineer-interview. Team loop detail, disqualifiers.
45. Apple Software Engineer Interview. Aced. https://www.aced.io/guides/apple-software-engineer-interview. Team-based loop, debugging, AI rounds, timeline.
46. Associate Software Engineer Hiring Process. Ascensus Careers. https://careers.ascensus.com/associate-software-engineer-hiring-process. Example Fortune 500-style HireVue process.
47. HireVue Interview Questions and Tips. Coursera. https://www.coursera.org/articles/hirevue-interview-questions. What HireVue is; typical questions.
48. The Key Skills Employers Seek on College Students' Resumes (Job Outlook 2026). NACE. https://naceweb.org/talent-acquisition/candidate-selection/the-key-skills-employers-seek-on-college-students-resumes. Problem-solving, teamwork, communication rankings.
49. Data Analyst Interview Guide. Aced. https://www.aced.io/blog/data-analyst-interview-guide. Analyst stages, SQL depth, statistics, cases, take-homes.
50. Data Analyst Interview Questions 2026. ManyOffer on DEV Community. https://dev.to/manyoffer_career/data-analyst-interview-questions-2026-sql-case-studies-behavioral-with-answers-ilm. SQL as pass/fail, window-function examples, drop diagnosis.
51. A/B Testing Interview Questions and Answers. DataLemur. https://datalemur.com/blog/ab-testing-interview-questions-and-answers. Power, sample size, duration, multiple comparisons.
52. A/B Testing: 7 Common Questions in Data Science Interviews, Part 1. KDnuggets. https://www.kdnuggets.com/2021/04/ab-testing-7-common-questions-answers-data-science-interviews-1.html. Sample-size rule of thumb, interference.
53. Top Python Pandas Interview Questions and Answers. DataCamp. https://datacamp.com/blog/top-python-pandas-interview-questions-and-answers. Pandas topics.
54. Google Data Analyst Interview Guide. Prepfully. https://prepfully.com/interview-guides/google-data-analyst. Google analyst rounds and examples.
55. Meta Data Scientist (Analytics) Interview. Aced. https://www.aced.io/guides/meta-data-scientist-interview. Meta analytics loop, SQL scope, case rounds.
56. Entry-Level Software Engineer Interview Questions. Indeed Canada. https://ca.indeed.com/career-advice/interviewing/entry-level-software-engineer-interview-questions. SDLC, agile, version control, testing questions.
57. SDLC Interview Questions and Answers. GUVI. https://www.guvi.in/blog/software-development-life-cycle-interview-questions-and-answers/. Fresher versus experienced SDLC topics.
58. The tech jobs market in 2025, part 3. The Pragmatic Engineer. https://newsletter.pragmaticengineer.com/p/tech-jobs-market-2025-part-3. Companies restarting junior hiring; what recruiters favour.
59. Is the Tech Job Market Recovering for New Grads in 2027? Simplify. https://simplify.jobs/blog/tech-job-market-new-grads-2027. Recruiting calendar, conversion rates, in-person rounds.
60. The Labor Market for Recent College Graduates. Federal Reserve Bank of New York. https://www.newyorkfed.org/research/college-labor-market. Unemployment and underemployment by major.
61. Hiring process overview. Amazon. https://atoz.amazon/en-us/jobs/hiring-process. Stages including assessments and loop interviews.
62. State of the job market, 2026. The Pragmatic Engineer, May 2026. https://newsletter.pragmaticengineer.com/p/state-of-the-job-market-2026. New-grad share of hires (paywalled; treat ratio as reported).
`;function s(){return e.jsxs("div",{className:"card",style:{maxWidth:860,margin:"0 auto"},children:[e.jsx("div",{className:"tiny muted",style:{textTransform:"uppercase",letterSpacing:1},children:"Why this path"}),e.jsx(t,{text:n})]})}export{s as default};
