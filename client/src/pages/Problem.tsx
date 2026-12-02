import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useApp } from "../state";
import { loadProblem, problemById, problemsFor, unitById } from "../content";
import Markdown from "../components/Markdown";
import CodeEditor from "../components/CodeEditor";
import Chat from "../components/Chat";
import type { ChatMessage } from "../api";
import { api } from "../api";
import { runTests } from "../lib/pyrun";
import type { RunResult } from "../lib/pyrun";
import { fmtMs, titleCase, tryJson } from "../lib/util";
import type { Problem as ProblemRecord, TestCase } from "../types";

const STEPS = ["Clarify", "Plan", "Code", "Edge cases", "Complexity"];
const STEP_XP = [5, 10, 25, 10, 10];

type PlanGrade = { sound: boolean; verdict: string; issues: string[]; nudge: string; expectedComplexity: string };
type EdgeGrade = { score: number; covered: string[]; missed: string[]; feedback: string };
type CxGrade = { correct: boolean; explanation: string; atScale: string };

export default function Problem() {
  const { problemId = "" } = useParams();
  const [sp, setSp] = useSearchParams();
  const codeMode = sp.get("mode") === "code";
  const { state, attempt, toast, setting } = useApp();
  const meta = problemById.get(problemId);
  const [p, setP] = useState<ProblemRecord | undefined>();
  const row = state?.progress.find((r) => r.item_id === problemId);
  const saved = useMemo(() => {
    try { return row?.data ? (JSON.parse(row.data) as { code?: string; plan?: string }) : {}; } catch { return {}; }
  }, [row?.data]);

  const [step, setStep] = useState(0);
  const [hints, setHints] = useState(0);
  const [code, setCode] = useState("");
  const [plan, setPlan] = useState("");
  const [planGrade, setPlanGrade] = useState<PlanGrade | null>(null);
  const [planTries, setPlanTries] = useState(0);
  const [res, setRes] = useState<RunResult | null>(null);
  const [hidden, setHidden] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState(0);
  const [cases, setCases] = useState<{ args: string; expected: string }[]>([{ args: "", expected: "" }, { args: "", expected: "" }, { args: "", expected: "" }]);
  const [caseResults, setCaseResults] = useState<{ ok: boolean; note: string }[] | null>(null);
  const [edgeGrade, setEdgeGrade] = useState<EdgeGrade | null>(null);
  const [cxT, setCxT] = useState("");
  const [cxS, setCxS] = useState("");
  const [cxGrade, setCxGrade] = useState<CxGrade | null>(null);
  const [timed, setTimed] = useState(setting("timed") === "on");
  const [elapsed, setElapsed] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [myArgs, setMyArgs] = useState("");
  const [myOut, setMyOut] = useState<{ ok: boolean; text: string; stdout: string } | null>(null);
  const t0 = useRef(performance.now());
  const aiOn = Boolean(state?.ai.configured);

  useEffect(() => {
    let live = true;
    setP(undefined);
    setRes(null); setHidden(null); setHints(0); setShowSolution(false); setMyOut(null); setMyArgs("");
    void loadProblem(problemId).then((full) => {
      if (!live || !full) return;
      setP(full);
      setStep(Math.min(row?.step ?? 0, 4));
      setCode(saved.code ?? full.starter);
      setPlan(saved.plan ?? "");
      t0.current = performance.now();
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problemId]);

  useEffect(() => {
    const t = setInterval(() => setElapsed(performance.now() - t0.current), 1000);
    return () => clearInterval(t);
  }, []);

  if (!meta) return <div className="card">Unknown problem.</div>;
  if (!p || !state) return <div className="card muted">Loading problem…</div>;
  const P = p;
  const unit = unitById.get(p.unitId);
  const siblings = problemsFor(p.unitId);
  const next = siblings[siblings.findIndex((x) => x.id === p.id) + 1];
  const timeLimitMs = 35 * 60_000;
  const overTime = timed && elapsed > timeLimitMs;

  async function complete(n: number, extra: Record<string, unknown> = {}, correct = true) {
    const xpBase = STEP_XP[n];
    const xp = n === 2 ? Math.max(5, xpBase - hints * 5) : xpBase;
    await attempt({ itemId: P.id, kind: "problem", unitId: P.unitId, correct, xp, step: n + 1, ms: Math.round(performance.now() - t0.current), data: { code, plan, hints, ...extra } });
    if (correct) setStep(Math.max(step, n + 1));
  }

  async function runVisible() {
    setBusy(true);
    setRes(await runTests(code, P.functionName, P.tests, P.unordered));
    setBusy(false);
  }
  async function runMine() {
    const a = tryJson(`[${myArgs}]`);
    if (!a.ok) { setMyOut({ ok: false, text: "Arguments are not valid JSON. Write them like: [2,7,11,15], 9", stdout: "" }); return; }
    setBusy(true);
    const r = await runTests(code, P.functionName, [{ args: a.value as unknown[], expected: undefined }], P.unordered);
    setBusy(false);
    const t = r.results[0];
    if (!r.compiled) setMyOut({ ok: false, text: r.error ?? "Your code did not compile.", stdout: r.stdout });
    else if (!t) setMyOut({ ok: false, text: "Could not run.", stdout: r.stdout });
    else if (t.error) setMyOut({ ok: false, text: t.error, stdout: r.stdout });
    else setMyOut({ ok: true, text: `${P.functionName}(${myArgs}) returned ${JSON.stringify(t.got)}`, stdout: r.stdout });
  }
  async function submitCode() {
    setBusy(true);
    const r = await runTests(code, P.functionName, [...P.tests, ...P.hiddenTests], P.unordered, 15_000);
    setHidden(r);
    setBusy(false);
    const ok = r.compiled && r.results.every((x) => x.pass);
    if (ok) {
      await complete(2, { passedAt: Date.now(), timed, overTime });
      toast(overTime ? "Passed, but over the 35-minute mark." : "All tests pass.", overTime ? "warn" : "ok");
    } else {
      await attempt({ itemId: P.id, kind: "problem", unitId: P.unitId, correct: false, step: step, data: { code } }).catch(() => undefined);
    }
  }
  async function checkPlan() {
    if (!plan.trim()) return;
    setPlanTries((n) => n + 1);
    if (!aiOn) { await complete(1); return; }
    setBusy(true);
    try {
      const r = await api.grade<PlanGrade>("plan", { title: P.title, statement: P.statement, complexity: P.complexity, solutionSummary: P.hints[2], plan });
      setPlanGrade(r.result);
      if (r.result.sound || planTries >= 1) await complete(1, { planSound: r.result.sound });
    } catch (e) { toast(e instanceof Error ? e.message : String(e), "warn"); } finally { setBusy(false); }
  }
  async function checkCases() {
    const parsed: TestCase[] = [];
    const notes: { ok: boolean; note: string }[] = [];
    for (const c of cases) {
      if (!c.args.trim()) { notes.push({ ok: false, note: "empty" }); continue; }
      const a = tryJson(`[${c.args}]`);
      if (!a.ok) { notes.push({ ok: false, note: "arguments are not valid JSON (write them like 1, [2,3], \"x\")" }); continue; }
      const e = c.expected.trim() ? tryJson(c.expected) : { ok: true as const, value: undefined };
      if (!e.ok) { notes.push({ ok: false, note: "expected value is not valid JSON" }); continue; }
      parsed.push({ args: a.value as unknown[], expected: e.value });
      notes.push({ ok: true, note: "" });
    }
    if (!parsed.length) { setCaseResults(notes); return; }
    setBusy(true);
    const r = await runTests(P.solution, P.functionName, parsed, P.unordered);
    let k = 0;
    const out = notes.map((n) => {
      if (!n.ok) return n;
      const t = r.results[k++];
      if (!t) return { ok: false, note: "could not run" };
      if (t.error) return { ok: false, note: `reference solution raised: ${t.error}` };
      if (t.expected === undefined) return { ok: true, note: `reference answer: ${JSON.stringify(t.got)}` };
      return t.pass ? { ok: true, note: `expected value confirmed: ${JSON.stringify(t.got)}` } : { ok: false, note: `your expected value is off; reference gives ${JSON.stringify(t.got)}` };
    });
    setCaseResults(out);
    const valid = out.filter((o) => o.ok).length;
    let score = Math.min(100, Math.round((valid / Math.max(3, P.edgeCaseIdeas.length)) * 100));
    let grade: EdgeGrade | null = null;
    if (aiOn) {
      try {
        const g = await api.grade<EdgeGrade>("edgecases", { title: P.title, statement: P.statement, edgeCaseIdeas: P.edgeCaseIdeas, cases: parsed, results: out.map((o) => o.note) });
        grade = g.result; score = g.result.score; setEdgeGrade(grade);
      } catch (e) { toast(e instanceof Error ? e.message : String(e), "warn"); }
    }
    setBusy(false);
    await complete(3, { edgeScore: score }, score >= 60);
    if (score < 60) toast("Coverage under 60%. Add the cases you missed and check again.", "warn");
  }
  async function checkComplexity() {
    if (!cxT || !cxS) return;
    const right = cxT === P.complexity.time && cxS === P.complexity.space;
    await complete(4, { complexityRight: right, chosen: { time: cxT, space: cxS } }, true);
    if (aiOn) {
      setBusy(true);
      try {
        const g = await api.grade<CxGrade>("complexity", { title: P.title, solution: P.solution, complexity: P.complexity, chosenTime: cxT, chosenSpace: cxS });
        setCxGrade(g.result);
      } catch { /* optional */ } finally { setBusy(false); }
    } else setCxGrade({ correct: right, explanation: `Reference: time ${P.complexity.time}, space ${P.complexity.space}.`, atScale: "" });
  }

  const clarifyCtx = { title: p.title, statement: p.statement, constraints: p.constraints, clarifyingQuestions: p.clarifyingQuestions };
  const onAsked = (_t: string, all: ChatMessage[]) => setAsked(all.filter((m) => m.role === "user").length);

  return (
    <div className="grid" style={{ gridTemplateColumns: "minmax(0,1fr)", maxWidth: 1000, margin: "0 auto" }}>
      <div className="card">
        <div className="row between">
          <div>
            <div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}><Link to={`/unit/${p.unitId}`}>{unit?.title}</Link> · {titleCase(p.pattern)}</div>
            <h1 style={{ margin: 0 }}>{p.title} <span className={`badge-diff ${p.difficulty}`}>{p.difficulty}</span></h1>
          </div>
          <div className="row small">
            <label className="row tiny muted"><input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} style={{ width: "auto" }} /> timed</label>
            <span className={`pill ${overTime ? "danger" : ""}`}>⏱ {fmtMs(elapsed)}{timed ? " / 35:00" : ""}</span>
          </div>
        </div>
        <div className="row small" style={{ marginTop: 10 }}>
          <span className="seg">
            <button className={codeMode ? "active" : ""} onClick={() => setSp({ mode: "code" }, { replace: true })}>💻 Just code</button>
            <button className={!codeMode ? "active" : ""} onClick={() => setSp({}, { replace: true })}>🎤 Interview flow (5 steps)</button>
          </span>
          <span className="tiny muted">{codeMode ? "Editor, Run and Submit straight away." : "Clarify, plan, code, edge cases, complexity."}</span>
        </div>
        {!codeMode && <div className="steps" style={{ marginTop: 12 }}>
          {STEPS.map((s, i) => (
            <button key={s} className={`step ${i === step ? "active" : ""} ${(row?.step ?? 0) > i ? "done" : ""}`} onClick={() => i <= (row?.step ?? 0) && setStep(i)} disabled={i > (row?.step ?? 0)}>
              {(row?.step ?? 0) > i ? "✓ " : `${i + 1}. `}{s}
            </button>
          ))}
        </div>}
        <Markdown text={p.statement} />
        {p.examples?.map((ex, i) => (
          <pre key={i} className="small">Input: {ex.input}{"\n"}Output: {ex.output}{ex.explanation ? `\n${ex.explanation}` : ""}</pre>
        ))}
        {p.constraints?.length > 0 && <div className="small muted">Constraints: {p.constraints.join(" · ")}</div>}
        <div className="row small" style={{ marginTop: 10 }}>
          {p.leetcodeUrl && <a href={p.leetcodeUrl} target="_blank" rel="noreferrer">LeetCode ↗</a>}
          {p.videoUrl && <a href={p.videoUrl} target="_blank" rel="noreferrer">Video solution ↗</a>}
          <span className="right row">
            {hints < p.hints.length && <button className="btn-sm" onClick={() => setHints((h) => h + 1)}>💡 Hint {hints + 1}/{p.hints.length} (−5 XP)</button>}
          </span>
        </div>
        {hints > 0 && <div className="feedback small" style={{ marginTop: 8 }}>{p.hints.slice(0, hints).map((h, i) => <div key={i}><b>Hint {i + 1}.</b> {h}</div>)}</div>}
      </div>

      {!codeMode && step === 0 && (
        <div className="card stack">
          <h2>1. Clarify before you solve</h2>
          <p className="small muted">Mupiwa's first rule. Ask the interviewer about input size, duplicates, empty input, value ranges, and what exactly to return. Two or three good questions, then move on.</p>
          {aiOn ? (
            <Chat role="clarify" context={clarifyCtx} compact placeholder="Ask a clarifying question…" onAssistantDone={onAsked} />
          ) : (
            <div className="feedback small"><b>Questions a strong candidate asks here:</b><ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{p.clarifyingQuestions.map((q) => <li key={q}>{q}</li>)}</ul></div>
          )}
          <div className="row">
            <button className="btn-primary" disabled={aiOn && asked === 0} onClick={() => void complete(0, { asked })}>I have what I need → Plan</button>
            {aiOn && asked === 0 && <span className="tiny muted">Ask at least one question first.</span>}
          </div>
        </div>
      )}

      {!codeMode && step === 1 && (
        <div className="card stack">
          <h2>2. Plan in words</h2>
          <p className="small muted">Think aloud. Name the data structure, the approach, the trade-off, and the complexity you expect. No code yet.</p>
          <textarea rows={6} value={plan} onChange={(e) => setPlan(e.target.value)} placeholder="I'll use a hash map from value to index, so that…" />
          {planGrade && (
            <div className={`feedback small ${planGrade.sound ? "correct" : "wrong"}`}>
              <b>{planGrade.verdict}</b>
              {planGrade.issues.length > 0 && <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{planGrade.issues.map((i) => <li key={i}>{i}</li>)}</ul>}
              <div style={{ marginTop: 6 }}>{planGrade.nudge}</div>
              <div className="muted" style={{ marginTop: 6 }}>Expected complexity: {planGrade.expectedComplexity}</div>
            </div>
          )}
          <div className="row">
            <button className="btn-primary" disabled={busy || !plan.trim()} onClick={() => void checkPlan()}>{busy ? "Checking…" : aiOn ? "Check my plan" : "Plan written → Code"}</button>
            {planTries > 0 && aiOn && <span className="tiny muted">Second check moves you on regardless.</span>}
          </div>
        </div>
      )}

      {(codeMode || step === 2) && (
        <div className="card stack">
          <h2>{codeMode ? "Your code" : "3. Code it"}</h2>
          <p className="small muted">Python runs in your browser. Run the visible tests as often as you like; Submit runs the hidden tests too. <code>print()</code> output shows under the results.</p>
          <CodeEditor value={code} onChange={setCode} height={codeMode ? "420px" : "320px"} />
          <div className="row">
            <button onClick={() => void runVisible()} disabled={busy}>▶ Run visible tests</button>
            <button className="btn-primary" onClick={() => void submitCode()} disabled={busy}>Submit</button>
            {busy && <span className="small muted">Running…</span>}
            <button className="btn-sm btn-ghost right" onClick={() => { if (code !== P.starter && !window.confirm("Replace your code with the starter code?")) return; setCode(P.starter); setRes(null); setHidden(null); }}>↺ Reset</button>
            <button className="btn-sm btn-ghost" onClick={() => setShowSolution((s) => !s)}>{showSolution ? "Hide" : "Show"} solution (no XP for this step)</button>
          </div>
          {(hidden ?? res) && (() => {
            const r = hidden ?? res!;
            const passed = r.results.filter((x) => x.pass).length;
            return (
              <div className="stack">
                {!r.compiled && <pre style={{ color: "var(--danger)" }}>{r.error}</pre>}
                {r.compiled && <div className="small"><b>{passed}/{r.results.length}</b> tests pass {hidden ? "(including hidden)" : ""} · {r.ms} ms</div>}
                <div className="tests">
                  {r.results.map((t, i) => (
                    <div key={i} className={`test ${t.pass ? "pass" : "fail"}`}>
                      <span>{t.pass ? "✅" : "❌"}</span>
                      <span className="mono">{i >= p.tests.length ? "hidden: " : ""}{p.functionName}({t.args.map((a) => JSON.stringify(a)).join(", ")}) → {JSON.stringify(t.expected)}{!t.pass && <> · got {t.error ? <span style={{ color: "var(--danger)" }}>{t.error}</span> : JSON.stringify(t.got)}</>}</span>
                    </div>
                  ))}
                </div>
                {r.stdout && <pre className="small">{r.stdout}</pre>}
              </div>
            );
          })()}
          <details className="small">
            <summary style={{ cursor: "pointer" }}>Run with your own input</summary>
            <div className="row" style={{ marginTop: 8 }}>
              <span className="mono tiny">{p.functionName}(</span>
              <input className="mono" style={{ flex: 1, minWidth: 160 }} placeholder={p.tests[0] ? p.tests[0].args.map((a) => JSON.stringify(a)).join(", ") : "arguments as JSON"} value={myArgs} onChange={(e) => setMyArgs(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && myArgs.trim()) void runMine(); }} />
              <span className="mono tiny">)</span>
              <button className="btn-sm" disabled={busy || !myArgs.trim()} onClick={() => void runMine()}>▶ Run</button>
            </div>
            {myOut && <pre className="small" style={{ color: myOut.ok ? undefined : "var(--danger)", marginTop: 8 }}>{myOut.text}{myOut.stdout ? `\n\n${myOut.stdout}` : ""}</pre>}
          </details>
          {hidden && hidden.compiled && hidden.results.every((x) => x.pass) && (
            <div className="row">
              {codeMode
                ? <>{next ? <Link className="btn btn-primary" to={`/problem/${next.id}?mode=code`}>Next: {next.title} →</Link> : <Link className="btn btn-primary" to="/problems">Back to the problem bank</Link>}<button className="btn" onClick={() => setSp({}, { replace: true })}>Do the interview steps for this one</button></>
                : <button className="btn btn-primary" onClick={() => setStep(3)}>→ Edge cases</button>}
            </div>
          )}
          {showSolution && <div><div className="small muted">Reference solution</div><pre className="small"><code>{p.solution}</code></pre></div>}
        </div>
      )}

      {!codeMode && step === 3 && (
        <div className="card stack">
          <h2>4. Break your own code</h2>
          <p className="small muted">Write test cases that would break a naive solution: empty input, one element, duplicates, negatives, the biggest allowed input. Arguments as JSON separated by commas, like <span className="kbd">[3,1,2], 4</span>. Expected is optional; the reference solution fills it in.</p>
          <div className="stack">
            {cases.map((c, i) => (
              <div key={i} className="row">
                <input className="mono" placeholder="args, e.g. [], 0" value={c.args} onChange={(e) => setCases(cases.map((x, j) => (j === i ? { ...x, args: e.target.value } : x)))} style={{ flex: 2 }} />
                <input className="mono" placeholder="expected (optional)" value={c.expected} onChange={(e) => setCases(cases.map((x, j) => (j === i ? { ...x, expected: e.target.value } : x)))} style={{ flex: 1 }} />
                {caseResults?.[i] && <span className="tiny" style={{ flexBasis: "100%", color: caseResults[i].ok ? "var(--ok)" : "var(--danger)" }}>{caseResults[i].ok ? "✓ " : "✗ "}{caseResults[i].note}</span>}
              </div>
            ))}
          </div>
          <div className="row">
            <button className="btn-sm" onClick={() => setCases([...cases, { args: "", expected: "" }])}>+ case</button>
            <button className="btn-primary" disabled={busy} onClick={() => void checkCases()}>{busy ? "Checking…" : "Check coverage"}</button>
          </div>
          {edgeGrade && (
            <div className={`feedback small ${edgeGrade.score >= 60 ? "correct" : "wrong"}`}>
              <b>Coverage {edgeGrade.score}/100.</b> {edgeGrade.feedback}
              {edgeGrade.missed.length > 0 && <div style={{ marginTop: 6 }}><b>Missed:</b> {edgeGrade.missed.join("; ")}</div>}
            </div>
          )}
          {(row?.step ?? 0) >= 4 && <button className="btn-primary" onClick={() => setStep(4)}>→ Complexity</button>}
        </div>
      )}

      {!codeMode && step === 4 && (
        <div className="card stack">
          <h2>5. State the complexity</h2>
          <p className="small muted">Time and extra space of your solution. Then say out loud what happens at a million and a billion inputs.</p>
          <div className="grid grid-2">
            <label className="small">Time<select value={cxT} onChange={(e) => setCxT(e.target.value)} disabled={Boolean(cxGrade)}><option value="">Pick…</option>{p.complexityOptions.map((o) => <option key={o}>{o}</option>)}</select></label>
            <label className="small">Extra space<select value={cxS} onChange={(e) => setCxS(e.target.value)} disabled={Boolean(cxGrade)}><option value="">Pick…</option>{[...new Set([...p.complexityOptions, p.complexity.space])].map((o) => <option key={o}>{o}</option>)}</select></label>
          </div>
          {!cxGrade ? (
            <button className="btn-primary" disabled={!cxT || !cxS || busy} onClick={() => void checkComplexity()}>Check</button>
          ) : (
            <div className={`feedback ${cxGrade.correct ? "correct" : "wrong"} small`}>
              <b>{cxGrade.correct ? "Right." : `Not quite. Reference: ${p.complexity.time} time, ${p.complexity.space} space.`}</b>
              <div style={{ marginTop: 6 }}>{cxGrade.explanation}</div>
              {cxGrade.atScale && <div style={{ marginTop: 6 }}>{cxGrade.atScale}</div>}
              <div className="row" style={{ marginTop: 10 }}>
                {next ? <Link className="btn btn-primary" to={`/problem/${next.id}`}>Next problem: {next.title} →</Link> : <Link className="btn btn-primary" to={`/unit/${p.unitId}`}>Back to unit</Link>}
                <Link className="btn" to="/">Home</Link>
              </div>
            </div>
          )}
        </div>
      )}

      {(codeMode || step >= 1) && aiOn && (
        <div className="card">
          <details>
            <summary style={{ cursor: "pointer", fontWeight: 700 }}>🤖 Stuck? Ask the coach (explains, never solves)</summary>
            <div style={{ marginTop: 10 }}>
              <Chat role="tutor" compact context={{ problem: p.title, statement: p.statement, step: codeMode ? "Code (practice mode)" : STEPS[step], myCode: codeMode || step >= 2 ? code.slice(0, 3000) : undefined, myPlan: plan }} />
            </div>
          </details>
        </div>
      )}
    </div>
  );
}
