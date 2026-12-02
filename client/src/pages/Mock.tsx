import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApp } from "../state";
import Chat from "../components/Chat";
import CodeEditor from "../components/CodeEditor";
import type { ChatMessage } from "../api";
import { api } from "../api";
import { behavioural, designPrompts, loadProblems, COMPANIES } from "../content";
import type { Problem } from "../types";
import { currentWeek, pathStatus } from "../lib/path";
import { runTests } from "../lib/pyrun";
import { fmtMs, pick, titleCase } from "../lib/util";
import { speak } from "../lib/speech";

type MockType = "coding" | "design" | "resume" | "behavioural";
const MINUTES: Record<MockType, number> = { coding: 35, design: 40, resume: 15, behavioural: 10 };
type Score = { rubric: Record<string, number>; total: number; passed: boolean; fixes: string[]; summary: string };

export default function Mock() {
  const [sp] = useSearchParams();
  const { state, toast, refresh, setting } = useApp();
  const [type, setType] = useState<MockType>((sp.get("type") as MockType) ?? "coding");
  const [company, setCompany] = useState(sp.get("company") ?? "general");
  const bossWeek = sp.get("boss") ? Number(sp.get("boss")) : null;
  const [phase, setPhase] = useState<"setup" | "live" | "scoring" | "done">("setup");
  const [promptId, setPromptId] = useState(sp.get("prompt") ?? "");
  const [transcript, setTranscript] = useState<ChatMessage[]>([]);
  const [code, setCode] = useState("");
  const [score, setScore] = useState<Score | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const t0 = useRef(0);
  const voiceOn = setting("voice", "on") !== "off";
  const idle = elapsed > 0 && Date.now() - lastActivity > 45_000;

  const week = state ? currentWeek(state) : 1;

  // Full problems (statements, tests) are a separate chunk; fetch them only for coding mocks.
  const [problems, setProblems] = useState<Problem[] | null>(null);
  useEffect(() => {
    if (type === "coding" && !problems) void loadProblems().then(setProblems);
  }, [type, problems]);

  // Pick the interview prompt for this mock
  const picked = useMemo(() => {
    if (!state) return null;
    const unlocked = new Set(pathStatus(state).filter((s) => s.unlocked).map((s) => s.unit.id));
    if (type === "coding") {
      if (!problems) return null;
      const pool = problems.filter((p) => unlocked.has(p.unitId) && (week >= 3 ? p.difficulty !== "easy" : true));
      const p = promptId ? problems.find((x) => x.id === promptId) : pick(pool.length ? pool : problems, 1)[0];
      if (!p) return null;
      return { id: p.id, title: p.title, prompt: `${p.statement}\n\nExamples: ${p.examples.map((e) => `${e.input} -> ${e.output}`).join("; ")}`, notes: `Reference complexity ${p.complexity.time} time, ${p.complexity.space} space. Clarifying answers: ${p.clarifyingQuestions.join(" | ")}. Edge cases to probe: ${p.edgeCaseIdeas.join(", ")}.`, problem: p };
    }
    if (type === "design") {
      const level = week <= 3 ? "intro" : week <= 6 ? "standard" : "hard";
      const pool = designPrompts.filter((d) => d.level === level);
      const d = promptId ? designPrompts.find((x) => x.id === promptId) : pick(pool.length ? pool : designPrompts, 1)[0];
      if (!d) return null;
      return { id: d.id, title: d.title, prompt: `${d.prompt}\nRequirements: ${d.requirements.join("; ")}`, notes: `Scale: ${d.scaleNumbers.join("; ")}. Expected components: ${d.components.join(", ")}. Deep dives to push on: ${d.deepDives.join("; ")}. Pitfalls: ${d.pitfalls.join("; ")}. Ask the candidate to go deep on one component and to handle 100 million users.` };
    }
    if (type === "behavioural") {
      const pool = behavioural.filter((b) => (company === "general" ? b.company === "general" : b.company === company));
      const qs = pick(pool.length ? pool : behavioural, 3);
      return { id: qs.map((q) => q.id).join(","), title: `Behavioural (${company})`, prompt: `Ask these three questions one at a time, probing each with follow-ups before moving on: ${qs.map((q, i) => `${i + 1}. ${q.question}${q.principle ? ` (${q.principle})` : ""}`).join(" ")}`, notes: qs.map((q) => `${q.question}: looking for ${q.lookingFor.join(", ")}. ${q.starNotes}`).join("\n") };
    }
    return { id: "resume", title: "Resume deep-dive", prompt: "Grill the candidate on their resume.", notes: "" };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, company, promptId, state?.today, phase === "setup", problems]);

  useEffect(() => {
    if (phase !== "live") return;
    const timer = setInterval(() => setElapsed(performance.now() - t0.current), 1000);
    return () => clearInterval(timer);
  }, [phase]);

  if (!state) return null;
  const aiOn = state.ai.configured;
  const minutes = MINUTES[type];

  function start() {
    if (!picked) return;
    if (type === "coding" && picked.problem) setCode(picked.problem.starter);
    t0.current = performance.now();
    setLastActivity(Date.now());
    setElapsed(0);
    setTranscript([]);
    setScore(null);
    setPhase("live");
    void speak(`Hi Kudzai. I'm your ${titleCase(company)} interviewer today. We have ${minutes} minutes. Say hello when you're ready and I'll give you the prompt.`, { enabled: voiceOn });
  }

  async function finish(all: ChatMessage[]) {
    setPhase("scoring");
    let testsPassed = "n/a";
    if (type === "coding" && picked?.problem && code.trim()) {
      const r = await runTests(code, picked.problem.functionName, [...picked.problem.tests, ...picked.problem.hiddenTests], picked.problem.unordered);
      testsPassed = r.compiled ? `${r.results.filter((x) => x.pass).length}/${r.results.length}` : "did not compile";
    }
    let s: Score;
    try {
      const g = await api.grade<Score>("mock_score", { mockType: type, company, prompt: picked?.prompt, transcript: all.filter((m) => !m.content.startsWith("(45 seconds")), code: type === "coding" ? code : undefined, testsPassed });
      s = g.result;
    } catch (e) {
      toast(`Scoring failed: ${e instanceof Error ? e.message : String(e)}`, "warn");
      setPhase("live");
      return;
    }
    setScore(s);
    await api.mock({ type, company, week: bossWeek ?? week, boss: Boolean(bossWeek), passed: s.passed, scoreTotal: s.total, rubric: s.rubric, fixes: s.fixes, transcript: all });
    await refresh();
    setPhase("done");
    void speak(`${s.passed ? "You passed." : "Not a pass this time."} ${s.total} out of 30. ${s.summary}`, { enabled: voiceOn });
  }

  const mockCtx = { mockType: type, prompt: picked?.prompt, notes: picked?.notes, resume: type === "resume" ? state.settings.resumeText : undefined };

  if (phase === "setup")
    return (
      <div className="card stack" style={{ maxWidth: 720, margin: "0 auto" }}>
        <h1>🎙️ Mock interview{bossWeek ? ` · week ${bossWeek} boss` : ""}</h1>
        <p className="small muted">Spoken, like the real thing. The interviewer greets you, gives the prompt, answers clarifying questions, shows a reminder after 45 seconds of silence, insists on tests and complexity, then scores you on Mupiwa's rubric with three fixes. {bossWeek ? `Pass (20+/30, nothing below 2) to unlock week ${bossWeek + 1}.` : ""}</p>
        {!aiOn && <div className="feedback wrong small">Live mocks require the server edition with AI enabled.</div>}
        <div className="grid grid-2">
          <label className="small">Type
            <select value={type} onChange={(e) => { setType(e.target.value as MockType); setPromptId(""); }}>
              <option value="coding">Coding problem (35 min)</option>
              <option value="design">System design (40 min)</option>
              <option value="resume">Resume deep-dive (15 min)</option>
              <option value="behavioural">Behavioural, STAR (10 min)</option>
            </select>
          </label>
          <label className="small">Interviewer persona
            <select value={company} onChange={(e) => setCompany(e.target.value)}>
              {COMPANIES.map((c) => <option key={c} value={c}>{c === "general" ? "Fortune 500 general" : titleCase(c)}</option>)}
            </select>
          </label>
        </div>
        {picked && type !== "behavioural" && type !== "resume" && (
          <div className="small muted">Prompt: <b>{picked.title}</b> <button className="btn-sm btn-ghost" onClick={() => setPromptId(`${Math.random()}`)}>shuffle</button></div>
        )}
        {type === "resume" && !state.settings.resumeText && <div className="feedback wrong small">Paste your resume in <Link to="/resume">Resume</Link> first.</div>}
        <button className="btn-primary btn-lg" disabled={!aiOn || !picked || (type === "resume" && !state.settings.resumeText)} onClick={start}>Start</button>
      </div>
    );

  return (
    <div className="grid" style={{ gridTemplateColumns: type === "coding" && phase === "live" ? "minmax(0,1fr) minmax(0,1fr)" : "minmax(0,1fr)", maxWidth: 1100, margin: "0 auto" }}>
      <div className="card stack">
        <div className="row between">
          <h2 style={{ margin: 0 }}>{picked?.title}</h2>
          <span className={`pill ${elapsed > minutes * 60_000 ? "danger" : ""}`}>⏱ {fmtMs(elapsed)} / {minutes}:00</span>
        </div>
        {phase === "live" && (
          <>
            <Chat
              key="live"
              role="mock"
              company={company}
              voice
              context={mockCtx}
              initialMessages={transcript}
              placeholder="Speak with the mic or type. Say 'I'm done' when finished."
              onMessages={(m) => { setTranscript(m); setLastActivity(Date.now()); }}
              onAssistantDone={(text, all) => { if (text.trim() === "END") void finish(all); }}
            />
            {idle && <div className="small muted" role="status">Try stating your current approach or walking through a small example.</div>}
            <div className="row">
              <button className="btn-danger btn-sm" onClick={() => void finish(transcript)} disabled={transcript.length < 2}>Finish and score</button>
              <span className="tiny muted">The interviewer also ends it when you say you're done.</span>
            </div>
          </>
        )}
        {phase === "scoring" && <div className="muted">Scoring your interview on the rubric…</div>}
        {phase === "done" && score && (
          <div className="stack">
            <div className={`feedback ${score.passed ? "correct" : "wrong"}`}>
              <div style={{ fontSize: "1.4rem", fontWeight: 800 }}>{score.passed ? "PASS" : "NOT YET"} · {score.total}/30</div>
              <p className="small" style={{ marginTop: 6 }}>{score.summary}</p>
            </div>
            <div className="grid grid-3">
              {Object.entries(score.rubric).map(([k, v]) => (
                <div key={k} className="card tight"><div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}>{k}</div><div style={{ fontSize: "1.3rem", fontWeight: 800 }}>{v}/5</div><div className="bar"><i style={{ width: `${(v / 5) * 100}%` }} /></div></div>
              ))}
            </div>
            <div className="feedback small"><b>Three fixes before your next mock</b><ol style={{ margin: "6px 0 0", paddingLeft: 18 }}>{score.fixes.map((f) => <li key={f}>{f}</li>)}</ol></div>
            <details><summary className="small muted" style={{ cursor: "pointer" }}>Transcript</summary><div className="chat" style={{ marginTop: 8 }}>{transcript.map((m, i) => <div key={i} className={`msg ${m.role}`}>{m.content}</div>)}</div></details>
            <div className="row">
              <button className="btn-primary" onClick={() => { setPhase("setup"); setPromptId(""); }}>Another mock</button>
              <Link className="btn" to="/path">Path</Link>
              <Link className="btn" to="/readiness">Readiness</Link>
            </div>
          </div>
        )}
      </div>
      {type === "coding" && phase === "live" && (
        <div className="card stack">
          <h3>Your code</h3>
          <CodeEditor value={code} onChange={(v) => { setCode(v); setLastActivity(Date.now()); }} height="420px" />
          <div className="tiny muted">Tests run when you finish. Talk through what you type.</div>
        </div>
      )}
    </div>
  );
}
