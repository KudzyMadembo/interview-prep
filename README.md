# Interview Prep

Kudzai's personal study app for new-grad software developer (SDE I / L3) and data analyst interviews at Google, Meta, Amazon, Microsoft, Apple and the Fortune 500. Built from the advice Mupiwa gave on 23 Nov 2026: fundamentals first, state complexity at scale, high-level system design, defend every resume line, clarify before solving, test what breaks, and know the AI tools.

Why this path, with sources: [docs/research.md](docs/research.md). Project history and decisions: [docs/HANDOFF.md](docs/HANDOFF.md).

## What it does

- **Every lesson is a study session**: first watch a short YouTube lecture that introduces the idea (embedded, 93 verified videos); then read the lesson in bite-size parts, one idea per screen with a progress bar, written for someone with no computing background: each idea opens with a What / How / Why card, every term is explained where it first appears and collected in a "New words" card and the lesson's word list, worked examples are traced step by step, and most bites end with a quick tap-to-answer question with instant feedback; then answer three understanding questions aloud or typed. The AI coach grades each answer against a rubric and teaches the missing piece; an average of 6/10 passes the lesson. Without an API key you rate yourself against the rubric.
- **Words**: a searchable dictionary of every term from every lesson, in plain English, each linked to the lessons that teach it.
- **A 29-unit path over 8 weeks** (core + developer + analyst tracks). Units unlock in order; each week ends with a **boss mock interview** that gates the next week (override allowed, recorded).
- **Duolingo mechanics**: daily XP goal, streak, levels, mixed short exercises (multiple choice, fill the blank, order the steps, predict the output, pick the Big-O, fix the bug, write code, write SQL, answer aloud), spaced review (SM-2), wrong answers re-queued.
- **Coding practice (the Code tab)**: all 120 problems in one bank, filterable by topic, difficulty and status, with a random-problem button. "Just code" opens the editor straight away: Run checks the visible tests, Submit runs the hidden ones and records the solve, "Run with your own input" calls your function on any arguments and shows `print()` output. Every lesson and unit links to its problems.
- **Coding problems with a 5-step interview flow**: clarify with the AI interviewer, plan in words and get it checked, code in Python with hidden tests (Pyodide in the browser), write your own edge cases and get graded on coverage, state time and space complexity. Hint ladder, linked video solutions, timed mode.
- **SQL in the browser** (sql.js) with expected-result checking.
- **AI coach** (Anthropic Claude via the Messages API, `claude-sonnet-5-5` by default): tutor that explains without solving, spoken mock interviewer scoring on Mupiwa's rubric with three fixes, resume grilling. Voice via the browser Web Speech API. Running cost shown in-app with a daily cap.
- **Readiness**: two gauges (developer, analyst) with hard gates and a plain verdict.
- **PWA**: install on the phone; "snack mode" serves 5-minute bites.
- Single user, SQLite for progress, JSON export/import, optional single-password gate.

## Run it

Requires Node 24+ (Node 26 installed under `~/.local/node` on the Mac). Python is not needed on the host; it runs in the browser.

```bash
export PATH="$HOME/.local/bin:$PATH"   # if node/npm are not already on your PATH
npm install
cp .env.example .env                    # then paste your ANTHROPIC_API_KEY into .env
npm run dev
```

Open http://localhost:5173. The API runs on :8787 (`API_PORT`) and Vite proxies `/api` to it. To use it on your phone over home Wi-Fi, open `http://<your-mac-ip>:5173` (Vite listens on all interfaces) and "Add to Home Screen".

Without an API key everything works except the AI coach, mocks and AI grading (spoken answers fall back to self-assessment).

### Production build

```bash
npm run build
API_HOST=127.0.0.1 npm start   # serves the built app and API on this Mac at :8787
```

### Password gate (for a deployed copy)

```bash
npm run hash-password -- 'your password'
```

Put the printed `APP_PASSWORD_HASH=...` line and a long random `SESSION_SECRET` in `.env`. With no hash set, the app is open (fine locally).

## Layout

```
client/      Vite + React + TypeScript PWA
server/      Express API (Node, TypeScript run directly), SQLite via node:sqlite, Anthropic SDK
content/     All study content as JSON (see content/SCHEMA.md); content/v0 is the first draft from the Windows laptop
docs/        Research write-up, handoff notes, Mupiwa transcript
scripts/     Content verifiers (python3 -I scripts/verify_*.py, npm run content:check)
data/        progress.sqlite (git-ignored)
```

## Content

Current content includes 120 Python problems across 16 patterns, 50 SQL exercises, 340 short exercises, 211 flashcards, 93 lessons, 20 design prompts, 70 behavioural questions, and 6 company guides. Problems, lessons and flashcards have reached their v1 targets.

Validate after editing content:

```bash
npm run content:check
python3 -I scripts/verify_problems.py content/problems-a.json
python3 -I scripts/verify_problems_b.py content/problems-b.json
python3 -I scripts/verify_lessons.py      # long-form lessons meet content/LESSON_STYLE.md
python3 -I scripts/verify_bites.py --all  # bite-size lessons meet the Bite format rules
```

## Deploying the server edition (Fly.io)

The repo carries a `Dockerfile`, `.dockerignore` and `fly.toml`. Progress lives on a persistent volume at `/data`; secrets never go in the repo. One-time setup, from the project folder, after installing `flyctl` and signing in:

```bash
fly launch --no-deploy --copy-config --name <your-app-name> --region <nearest-region>
```

```bash
fly volumes create data --size 1 --region <nearest-region>
```

```bash
bash scripts/fly-secrets.sh
```

That script reads the API key from `.env`, asks you for the app password (only its hash is uploaded) and generates a session secret, without printing any of them. In production the server refuses to start without a password hash and a 32+ character session secret, and it locks an address out for 15 minutes after 8 wrong passwords.

```bash
fly deploy
```

Then open the URL `fly deploy` prints, install it on the phone and log in with the password. Redeploy with `fly deploy` after pulling new commits. The machine stops when idle and starts on the first request, so the free allowance covers one user. Railway or Render work the same way with the `Dockerfile`: mount a volume at `/data` and set the same secrets plus `NODE_ENV=production`.

## Phone edition on GitHub Pages

Open [Interview Prep](https://kudzymadembo.github.io/interview-prep/) in your phone browser. Study progress is stored in that browser. Use Settings to export a backup. AI tutoring, live mocks, and server progress sync require the Express edition.

Every push to `main` rebuilds and publishes it through the GitHub Actions workflow in `.github/workflows/pages.yml`. To publish by hand: `npm exec -w client -- vite build --mode pages`, then put the contents of `client/dist` at the root of the `gh-pages` branch with a `.nojekyll` file.
