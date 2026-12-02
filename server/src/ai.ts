import { Router } from "express";
import type { Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { db } from "./db.ts";
import { costUsd } from "./pricing.ts";

export const aiRouter = Router();

const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5";
const CAP = Number(process.env.DAILY_COST_CAP_USD ?? 3);
const client = process.env.ANTHROPIC_API_KEY ? new Anthropic() : null;

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function spentToday(): number {
  const r = db.prepare("SELECT COALESCE(SUM(cost_usd),0) AS c FROM ai_usage WHERE date = ?").get(today()) as { c: number };
  return r.c;
}
function record(role: string, model: string, u: Anthropic.Usage): number {
  const cost = costUsd(model, u);
  db.prepare(
    `INSERT INTO ai_usage(at, date, role, model, input_tokens, output_tokens, cache_read, cache_write, cost_usd)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    new Date().toISOString(),
    today(),
    role,
    model,
    u.input_tokens,
    u.output_tokens,
    u.cache_read_input_tokens ?? 0,
    u.cache_creation_input_tokens ?? 0,
    cost,
  );
  return cost;
}
function guard(res: Response): boolean {
  if (!client) {
    res.status(503).json({ error: "no_api_key", message: "ANTHROPIC_API_KEY is not set in .env, so the AI tutor is off." });
    return false;
  }
  const spent = spentToday();
  if (spent >= CAP) {
    res.status(402).json({ error: "cap_reached", message: `Daily AI budget of $${CAP.toFixed(2)} reached ($${spent.toFixed(2)} spent). Resets tomorrow.` });
    return false;
  }
  return true;
}

/* ------------------------------------------------------------------ prompts */

const RUBRIC = `Grade against Mupiwa's rubric (what big-tech interviewers actually score):
1. Clarify before solving: asked about input size, duplicates, empty input, expected output, constraints.
2. Plan aloud: explained the approach and at least one trade-off before coding; named the data structure and why.
3. Correctness: working code, right data structure, handles the examples.
4. Testing: proposed cases that break the code (empty, one element, duplicates, negatives, huge n, division by zero).
5. Complexity: stated time AND space complexity correctly and said what happens at 1 million or 1 billion rows.
6. Communication: concise, structured, recovered calmly from hints.`;

const BASE = `You are the AI coach inside Kudzai's personal interview-prep app. Kudzai is a recent computer science graduate (recent work in data analytics and graph data science) preparing for new-grad software developer (SDE I / L3) and data analyst interviews at Google, Meta, Amazon, Microsoft, Apple and Fortune 500 companies, on an 8-week plan. Python only (SQL for the analyst track).

House rules: be direct, warm and brief. Never write the full solution unless Kudzai explicitly asks for it after trying. Prefer a question or a nudge over an answer. Use plain language, short paragraphs, no bullet walls. Code in fenced Python blocks only when it helps. Keep answers under 180 words unless asked for depth.

${RUBRIC}`;

const PERSONAS: Record<string, string> = {
  google:
    "Persona: a Google interviewer. Calm, precise, cares about clean code, correct complexity analysis, and generalising the problem (follow-ups that change constraints). Expects the candidate to drive.",
  meta:
    "Persona: a Meta interviewer. Fast-paced, expects two medium problems in 35 minutes with minimal hints, values speed, clear communication and getting to working code quickly, then optimising.",
  amazon:
    "Persona: an Amazon interviewer and bar raiser. Mixes a coding problem with Leadership Principles questions. Probes with 'tell me more', 'what was YOUR role', 'what would you do differently'. Wants specifics and data in STAR answers.",
  microsoft:
    "Persona: a Microsoft interviewer. Collaborative and friendly, cares about growth mindset, design sense in code, testing, and how the candidate handles feedback. Asks why you chose this approach.",
  apple:
    "Persona: an Apple interviewer. Team-specific and practical, cares about fundamentals, attention to detail, and passion for the product. Asks deep follow-ups on one topic rather than many shallow ones.",
  general:
    "Persona: an interviewer at a large Fortune 500 company (bank, retailer, insurer). Practical, cares about fundamentals, SQL and SDLC awareness, teamwork and communication more than puzzle tricks.",
};

type ChatBody = {
  role: "tutor" | "clarify" | "plan" | "mock" | "resume";
  company?: string;
  context?: Record<string, unknown>;
  messages: { role: "user" | "assistant"; content: string }[];
};

function systemFor(b: ChatBody): string {
  const ctx = b.context ?? {};
  const persona = b.company ? PERSONAS[b.company] ?? "" : "";
  switch (b.role) {
    case "clarify":
      return `${BASE}

Mode: CLARIFICATION step of a coding problem. You are the interviewer. Kudzai will ask clarifying questions about the problem; answer each one accurately and briefly using the problem statement, constraints and the answer key below. If Kudzai asks something not covered, answer the way a real interviewer would (often: "assume the simplest reasonable case" or give a concrete constraint). If Kudzai jumps straight to a solution without clarifying, gently say what a strong candidate would have asked first. Do not reveal the algorithm.
${persona}

Problem: ${ctx.title}
Statement: ${ctx.statement}
Constraints: ${JSON.stringify(ctx.constraints ?? [])}
Good clarifying questions and their answers (for your use only): ${JSON.stringify(ctx.clarifyingQuestions ?? [])}`;
    case "plan":
      return `${BASE}

Mode: PLAN step. Kudzai describes an approach in words before coding. Check it like an interviewer: is the data structure right, is the approach correct, what is its complexity, what edge case would break it? If the plan is sound, say so in one line and tell them to code it. If it is brute force, ask whether it can be faster and hint at the right structure without naming the full algorithm unless they are stuck twice. Never write code here.
${persona}

Problem: ${ctx.title}
Statement: ${ctx.statement}
Target complexity: ${JSON.stringify(ctx.complexity ?? {})}
Reference approach (for your use only, do not reveal verbatim): ${ctx.solutionSummary ?? ""}`;
    case "mock":
      return `${BASE}

Mode: LIVE MOCK INTERVIEW (${ctx.mockType ?? "coding"}), spoken aloud via text-to-speech, so write the way you would talk: short sentences, no markdown headers, no bullet lists, no code blocks unless Kudzai asks you to write something down. ${persona}
Flow: greet briefly, present the prompt, answer clarifying questions, let Kudzai drive, nudge only after they stall or after a wrong turn ("what happens when the list is empty?"). Before finishing, make sure you have asked for test cases and for time and space complexity. When Kudzai says they are done, or you receive the message [END], reply with exactly the word END.
Interview prompt: ${ctx.prompt ?? ""}
Interviewer notes (for your use only): ${ctx.notes ?? ""}`;
    case "resume":
      return `${BASE}

Mode: RESUME GRILLING, spoken aloud, so write the way you would talk: short sentences, no markdown, no bullets. ${persona}
You have Kudzai's resume below. Pick one project or role at a time and dig: what exactly did you build, what was your part, what were the numbers (users, rows, latency, accuracy), what broke, what would you change, and the Mupiwa question: how would you make it work for 100 million users? Push back on vague answers once, then move on. End when Kudzai says they are done or sends [END], replying with exactly END.
Resume:
${ctx.resume ?? "(no resume text provided; ask Kudzai to paste it in Settings)"}`;
    default:
      return `${BASE}

Mode: TUTOR. Kudzai is stuck or curious about something in the current lesson, exercise or problem. Explain the idea, not the answer: give the intuition, a tiny example, and one question that checks understanding. If they paste code, point to the line that is wrong and why, without rewriting the whole thing.
Current context: ${JSON.stringify(ctx).slice(0, 4000)}`;
  }
}

function sse(res: Response) {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();
  return (obj: unknown) => res.write(`data: ${JSON.stringify(obj)}\n\n`);
}

aiRouter.post("/chat", async (req: Request, res: Response) => {
  if (!guard(res)) return;
  const b = req.body as ChatBody;
  if (!b?.messages?.length) return res.status(400).json({ error: "messages required" });
  const send = sse(res);
  const system = systemFor(b);
  try {
    const stream = client!.beta.messages.stream({
      model: MODEL,
      max_tokens: 2048,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: b.role === "mock" || b.role === "resume" ? "low" : "medium" },
      system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
      messages: b.messages.slice(-40).map((m) => ({ role: m.role, content: m.content })),
    });
    for await (const event of stream) {
      if (event.type === "content_block_delta" && event.delta.type === "text_delta") send({ t: event.delta.text });
    }
    const final = await stream.finalMessage();
    const cost = record(b.role, final.model, final.usage);
    send({ done: true, stop: final.stop_reason, cost, todayUsd: spentToday(), capUsd: CAP });
  } catch (e) {
    send({ error: e instanceof Error ? e.message : String(e) });
  }
  res.end();
});

/* ------------------------------------------------------------------ grading */

const EdgeCases = z.object({
  score: z.number().int().min(0).max(100).describe("Coverage score 0-100"),
  covered: z.array(z.string()).describe("Edge-case ideas Kudzai covered"),
  missed: z.array(z.string()).describe("Important ideas Kudzai missed"),
  feedback: z.string().describe("Two or three sentences, direct"),
});
const Spoken = z.object({
  score: z.number().int().min(0).max(10),
  strengths: z.array(z.string()),
  improvements: z.array(z.string()),
  modelAnswerOutline: z.string().describe("A 3-5 sentence outline of a strong answer"),
});
const Plan = z.object({
  sound: z.boolean(),
  verdict: z.string().describe("One line: sound / needs work / wrong"),
  issues: z.array(z.string()),
  nudge: z.string().describe("One hint that moves them forward without giving the algorithm"),
  expectedComplexity: z.string(),
});
const MockScore = z.object({
  rubric: z.object({
    clarify: z.number().int().min(0).max(5),
    plan: z.number().int().min(0).max(5),
    correctness: z.number().int().min(0).max(5),
    testing: z.number().int().min(0).max(5),
    complexity: z.number().int().min(0).max(5),
    communication: z.number().int().min(0).max(5),
  }),
  total: z.number().int().min(0).max(30),
  passed: z.boolean().describe("true when total >= 20 and no rubric item is 0 or 1"),
  fixes: z.array(z.string()).length(3).describe("Exactly three concrete things to fix before the next mock"),
  summary: z.string().describe("Three or four sentences an interviewer would write in feedback"),
});
const Complexity = z.object({
  correct: z.boolean(),
  explanation: z.string().describe("Two sentences on why the right complexity is right"),
  atScale: z.string().describe("One sentence on what happens at 1 million and 1 billion inputs"),
});

type GradeKind = "edgecases" | "spoken" | "check" | "plan" | "mock_score" | "complexity";

aiRouter.post("/grade", async (req: Request, res: Response) => {
  if (!guard(res)) return;
  const { kind, payload } = req.body as { kind: GradeKind; payload: Record<string, unknown> };
  const p = payload ?? {};
  try {
    let prompt = "";
    let format;
    switch (kind) {
      case "edgecases":
        format = zodOutputFormat(EdgeCases);
        prompt = `Problem: ${p.title}\n${p.statement}\n\nReference edge-case ideas: ${JSON.stringify(p.edgeCaseIdeas)}\n\nKudzai's own test cases (args -> expected): ${JSON.stringify(p.cases)}\nWhich of these cases passed against the reference solution: ${JSON.stringify(p.results)}\n\nGrade the COVERAGE of Kudzai's cases against the reference ideas. A case counts as covering an idea when it exercises that situation. Be fair but strict; missing the empty/minimal input or the main tricky case should cost a lot.`;
        break;
      case "spoken":
        format = zodOutputFormat(Spoken);
        prompt = `Interview question: ${p.question}\nRubric (what a strong answer includes): ${JSON.stringify(p.rubric ?? [])}\n${p.company ? `Company: ${p.company}. ` : ""}${p.principle ? `Amazon Leadership Principle: ${p.principle}. ` : ""}\n\nKudzai's answer (transcribed speech, so ignore disfluencies):\n${p.answer}\n\nScore it 0-10 as a big-tech interviewer would (STAR structure, specifics and numbers, their own role, reflection). Be concrete in improvements.`;
        break;
      case "check":
        format = zodOutputFormat(Spoken);
        prompt = `Lesson: ${p.lesson}\nKey points of the lesson: ${JSON.stringify(p.keyPoints ?? [])}\nUnderstanding question: ${p.question}\nRubric (what a strong answer includes): ${JSON.stringify(p.rubric ?? [])}\n\nKudzai's answer (may be transcribed speech, so ignore disfluencies):\n${p.answer}\n\nYou are a patient tutor checking understanding after a lesson, not an interviewer. Score 0-10 for whether Kudzai actually understands the idea: 8-10 covers the rubric with correct reasoning, 6-7 mostly right with a gap, 4-5 partly right or vague, 0-3 wrong or empty. Strengths and improvements must be concrete and refer to the rubric; the model outline should teach the missing piece in plain words.`;
        break;
      case "plan":
        format = zodOutputFormat(Plan);
        prompt = `Problem: ${p.title}\n${p.statement}\nTarget complexity: ${JSON.stringify(p.complexity)}\nReference approach (do not reveal verbatim): ${p.solutionSummary}\n\nKudzai's plan, in their words:\n${p.plan}\n\nJudge the plan.`;
        break;
      case "mock_score":
        format = zodOutputFormat(MockScore);
        prompt = `${RUBRIC}\n\nMock type: ${p.mockType}. ${p.company ? `Company persona: ${p.company}.` : ""}\nPrompt given: ${p.prompt}\n\nFull transcript (interviewer = assistant, Kudzai = user):\n${JSON.stringify(p.transcript)}\n\n${p.code ? `Final code Kudzai wrote:\n${p.code}\nHidden tests passed: ${p.testsPassed}` : ""}\n\nScore each rubric item 0-5, compute the total, decide pass/fail, write exactly three fixes and a short summary.`;
        break;
      case "complexity":
        format = zodOutputFormat(Complexity);
        prompt = `Problem: ${p.title}\nReference solution:\n${p.solution}\nCorrect complexity: ${JSON.stringify(p.complexity)}\nKudzai chose: time ${p.chosenTime}, space ${p.chosenSpace}.\nExplain, and say what happens at scale.`;
        break;
      default:
        return res.status(400).json({ error: "unknown kind" });
    }
    const response = await client!.messages.parse({
      model: MODEL,
      max_tokens: 4096,
      output_config: { format, effort: "medium" },
      system: [{ type: "text", text: BASE, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: prompt }],
    });
    const cost = record(`grade:${kind}`, response.model, response.usage);
    if (response.stop_reason === "refusal" || !response.parsed_output) {
      return res.status(502).json({ error: "no_grade", stop: response.stop_reason, cost });
    }
    res.json({ result: response.parsed_output, cost, todayUsd: spentToday(), capUsd: CAP });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : String(e) });
  }
});

aiRouter.get("/usage", (_req, res) => {
  const rows = db
    .prepare("SELECT date, SUM(cost_usd) AS usd, COUNT(*) AS calls FROM ai_usage GROUP BY date ORDER BY date DESC LIMIT 30")
    .all();
  res.json({ todayUsd: spentToday(), capUsd: CAP, model: MODEL, configured: Boolean(client), days: rows });
});
