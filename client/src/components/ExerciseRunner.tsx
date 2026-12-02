import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../state";
import { exerciseById, flashcardById, unitById } from "../content";
import type { Exercise, Flashcard, Rating } from "../types";
import Markdown from "./Markdown";
import CodeEditor from "./CodeEditor";
import { runTests, execCapture } from "../lib/pyrun";
import type { RunResult } from "../lib/pyrun";
import { runSql } from "../lib/sqlrun";
import type { SqlResult } from "../lib/sqlrun";
import { canListen, listen } from "../lib/speech";
import type { Listener } from "../lib/speech";
import { api } from "../api";
import { norm, shuffle } from "../lib/util";

export interface RunnerItem {
  id: string;
  kind: "exercise" | "flashcard";
  unitId: string;
  reason?: "review" | "new";
}

type Answer = { correct: boolean; rating?: Rating; data?: unknown; xp?: number };

/* ------------------------------------------------------------------ item renderers */

function Mcq({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const ans = ex.answer as number;
  return (
    <div className="stack">
      <div className="options">
        {(ex.options ?? []).map((o, i) => (
          <button
            key={i}
            className={`option ${sel === i ? "selected" : ""} ${done && i === ans ? "correct" : ""} ${done && sel === i && i !== ans ? "wrong" : ""}`}
            disabled={done}
            onClick={() => setSel(i)}
          >
            <Markdown text={o} />
          </button>
        ))}
      </div>
      {!done && (
        <button className="btn-primary" disabled={sel === null} onClick={() => { setDone(true); onAnswer({ correct: sel === ans }); }}>
          Check
        </button>
      )}
    </div>
  );
}

function Fill({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  const [v, setV] = useState("");
  const [done, setDone] = useState(false);
  const accepted = (ex.answer as string[]).map(norm);
  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault();
        if (done || !v.trim()) return;
        setDone(true);
        onAnswer({ correct: accepted.includes(norm(v)), data: { typed: v } });
      }}
    >
      <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Type your answer" disabled={done} autoFocus style={{ flex: 1 }} />
      <button className="btn-primary" disabled={done || !v.trim()}>Check</button>
      {done && <div className="small muted">Accepted: {(ex.answer as string[]).join(" / ")}</div>}
    </form>
  );
}

function Order({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  const original = ex.items ?? [];
  const [items, setItems] = useState(() => {
    let s = shuffle(original);
    if (s.join() === original.join() && s.length > 1) s = [...s.slice(1), s[0]];
    return s;
  });
  const [done, setDone] = useState(false);
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const a = [...items];
    [a[i], a[j]] = [a[j], a[i]];
    setItems(a);
  };
  return (
    <div className="stack">
      <div className="order-list">
        {items.map((it, i) => (
          <div key={it} className="order-item">
            <span className="n">{i + 1}</span>
            <span style={{ flex: 1 }}>{it}</span>
            {!done && (
              <span className="moves">
                <button className="btn-sm" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
                <button className="btn-sm" onClick={() => move(i, 1)} disabled={i === items.length - 1}>↓</button>
              </span>
            )}
            {done && <span>{original[i] === it ? "✅" : "❌"}</span>}
          </div>
        ))}
      </div>
      {!done && <button className="btn-primary" onClick={() => { setDone(true); onAnswer({ correct: items.join("\u0001") === original.join("\u0001") }); }}>Check order</button>}
      {done && <div className="small muted">Correct order: {original.map((o, i) => `${i + 1}. ${o}`).join("  ")}</div>}
    </div>
  );
}

function Predict({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  const [v, setV] = useState("");
  const [done, setDone] = useState(false);
  const [actual, setActual] = useState<string | null>(null);
  const accepted = (ex.answer as string[]).map((s) => s.replace(/\s+$/g, ""));
  return (
    <div className="stack">
      <pre><code>{ex.code}</code></pre>
      <textarea value={v} onChange={(e) => setV(e.target.value)} placeholder="What does it print? (exact output)" rows={3} disabled={done} className="mono" />
      {!done ? (
        <button className="btn-primary" disabled={!v.trim()} onClick={async () => {
          setDone(true);
          const mine = v.replace(/\s+$/g, "");
          onAnswer({ correct: accepted.some((a) => a === mine || norm(a) === norm(mine)) });
          const r = await execCapture(ex.code ?? "");
          setActual(r.error ? `Error:\n${r.error}` : r.stdout.replace(/\s+$/g, ""));
        }}>Check</button>
      ) : (
        <div className="small"><b>Actual output</b> (run in your browser):<pre style={{ marginTop: 6 }}>{actual ?? "running…"}</pre></div>
      )}
    </div>
  );
}

function BigO({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  const [t, setT] = useState<number | null>(null);
  const [s, setS] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const opts = ex.options ?? [];
  const ansT = ex.answer as number;
  const ansS = ex.space ?? 0;
  return (
    <div className="stack">
      <pre><code>{ex.code}</code></pre>
      <div className="grid grid-2">
        <label className="small">Time complexity
          <select value={t ?? ""} onChange={(e) => setT(Number(e.target.value))} disabled={done}>
            <option value="" disabled>Pick…</option>
            {opts.map((o, i) => <option key={i} value={i}>{o}</option>)}
          </select>
        </label>
        <label className="small">Extra space
          <select value={s ?? ""} onChange={(e) => setS(Number(e.target.value))} disabled={done}>
            <option value="" disabled>Pick…</option>
            {opts.map((o, i) => <option key={i} value={i}>{o}</option>)}
          </select>
        </label>
      </div>
      {!done ? (
        <button className="btn-primary" disabled={t === null || s === null} onClick={() => { setDone(true); onAnswer({ correct: t === ansT && s === ansS, data: { time: t, space: s } }); }}>Check</button>
      ) : (
        <div className="small">Answer: time <b>{opts[ansT]}</b>{t !== ansT ? " ❌" : " ✅"}, space <b>{opts[ansS]}</b>{s !== ansS ? " ❌" : " ✅"}</div>
      )}
    </div>
  );
}

function CodeEx({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  const [code, setCode] = useState(ex.type === "fixbug" ? ex.code ?? "" : ex.starter ?? ex.code ?? "");
  const [res, setRes] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [tries, setTries] = useState(0);
  const fname = ex.functionName ?? "f";
  async function run(submit: boolean) {
    setBusy(true);
    const r = await runTests(code, fname, ex.tests ?? [], false);
    setRes(r);
    setBusy(false);
    const ok = r.compiled && r.results.length > 0 && r.results.every((x) => x.pass);
    if (submit) {
      setTries((n) => n + 1);
      if (ok || tries >= 2) {
        setDone(true);
        onAnswer({ correct: ok, data: { code } });
      }
    }
  }
  return (
    <div className="stack">
      {ex.type === "fixbug" && <div className="small muted">There is one bug. Fix it so every test passes. {ex.bugHint && tries > 0 ? <>Hint: {ex.bugHint}</> : null}</div>}
      <CodeEditor value={code} onChange={setCode} height="220px" />
      <div className="row">
        <button onClick={() => void run(false)} disabled={busy || done}>▶ Run tests</button>
        <button className="btn-primary" onClick={() => void run(true)} disabled={busy || done}>Submit</button>
        {tries > 0 && !done && <span className="small muted">Attempt {tries}/3</span>}
        {busy && <span className="small muted">Running Python in your browser…</span>}
      </div>
      {res && (
        <div className="tests">
          {!res.compiled && <pre style={{ color: "var(--danger)" }}>{res.error}</pre>}
          {res.results.map((t, i) => (
            <div key={i} className={`test ${t.pass ? "pass" : "fail"}`}>
              <span>{t.pass ? "✅" : "❌"}</span>
              <span className="mono">{fname}({t.args.map((a) => JSON.stringify(a)).join(", ")}) → expected {JSON.stringify(t.expected)}{!t.pass && <>, got {t.error ? <span style={{ color: "var(--danger)" }}>{t.error}</span> : JSON.stringify(t.got)}</>}</span>
            </div>
          ))}
          {res.stdout && <pre className="small">{res.stdout}</pre>}
        </div>
      )}
    </div>
  );
}

function SqlEx({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  const [q, setQ] = useState("SELECT ");
  const [res, setRes] = useState<SqlResult | null>(null);
  const [done, setDone] = useState(false);
  const [tries, setTries] = useState(0);
  const [showSchema, setShowSchema] = useState(true);
  async function run(submit: boolean) {
    const r = await runSql(ex.schema ?? "", q, ex.expected, ex.orderMatters);
    setRes(r);
    if (submit) {
      setTries((n) => n + 1);
      if (r.pass || tries >= 2) {
        setDone(true);
        onAnswer({ correct: Boolean(r.pass), data: { sql: q } });
      }
    }
  }
  return (
    <div className="stack">
      {ex.question && <Markdown text={ex.question} />}
      <details open={showSchema} onToggle={(e) => setShowSchema((e.target as HTMLDetailsElement).open)}>
        <summary className="small muted" style={{ cursor: "pointer" }}>Schema and data</summary>
        <pre className="small">{ex.schema}</pre>
      </details>
      <CodeEditor value={q} onChange={setQ} lang="sql" height="140px" />
      <div className="row">
        <button onClick={() => void run(false)} disabled={done}>▶ Run</button>
        <button className="btn-primary" onClick={() => void run(true)} disabled={done}>Submit</button>
        {tries > 0 && !done && <span className="small muted">Attempt {tries}/3{ex.hint ? ` · hint: ${ex.hint}` : ""}</span>}
      </div>
      {res && (
        <div className="stack">
          {res.error && <pre style={{ color: "var(--danger)" }}>{res.error}</pre>}
          {res.columns.length > 0 && (
            <div style={{ overflow: "auto" }}>
              <table className="result">
                <thead><tr>{res.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                <tbody>{res.rows.slice(0, 50).map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v === null ? <i className="muted">NULL</i> : String(v)}</td>)}</tr>)}</tbody>
              </table>
            </div>
          )}
          {res.pass !== undefined && !res.error && <div className="small">{res.pass ? "✅ Matches the expected result." : `❌ Not yet. ${res.rows.length} rows returned, ${ex.expected?.length ?? "?"} expected${ex.orderMatters ? " (order matters)" : ""}.`}</div>}
        </div>
      )}
      {done && ex.solution && <details><summary className="small muted" style={{ cursor: "pointer" }}>Reference solution</summary><pre className="small">{ex.solution}</pre></details>}
    </div>
  );
}

type SpokenGrade = { score: number; strengths: string[]; improvements: string[]; modelAnswerOutline: string };

function Spoken({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  const { state, toast } = useApp();
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [grade, setGrade] = useState<SpokenGrade | null>(null);
  const [done, setDone] = useState(false);
  const l = useRef<Listener | null>(null);
  const aiOn = Boolean(state?.ai.configured);
  function mic() {
    if (listening) { l.current?.stop(); return; }
    const base = text;
    const x = listen((t) => setText((base + " " + t).trim()), () => undefined, () => setListening(false), (e) => { setListening(false); toast(`Microphone: ${e}`, "warn"); });
    if (!x) { toast("Speech recognition not supported here; type instead.", "warn"); return; }
    l.current = x; setListening(true);
  }
  async function submit() {
    if (!text.trim()) return;
    setBusy(true);
    try {
      if (aiOn) {
        const r = await api.grade<SpokenGrade>("spoken", { question: ex.question ?? ex.prompt, rubric: ex.rubric, company: ex.company, principle: ex.principle, answer: text });
        setGrade(r.result);
        setDone(true);
        onAnswer({ correct: r.result.score >= 6, data: { type: "spoken", score: r.result.score, answer: text.slice(0, 2000) } });
      }
    } catch (e) {
      toast(e instanceof Error ? e.message : String(e), "warn");
    } finally { setBusy(false); }
  }
  return (
    <div className="stack">
      {ex.question && <div className="prompt"><Markdown text={ex.question} /></div>}
      {ex.company && <span className="pill">{ex.company}{ex.principle ? ` · ${ex.principle}` : ""}</span>}
      <div className="row" style={{ alignItems: "flex-start" }}>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} placeholder="Answer out loud with the mic, or type. Aim for STAR: situation, task, action, result." disabled={done} style={{ flex: 1 }} />
        {canListen() && <button className={`mic ${listening ? "on" : ""}`} onClick={mic} disabled={done}>🎤</button>}
      </div>
      {!done && (aiOn ? (
        <button className="btn-primary" disabled={busy || !text.trim()} onClick={() => void submit()}>{busy ? "Grading…" : "Submit for grading"}</button>
      ) : (
        <div className="stack">
          <div className="small muted">AI grading is off. Compare your answer with the rubric and rate yourself honestly:</div>
          <div className="row">
            <button onClick={() => { setDone(true); onAnswer({ correct: true, rating: "easy", data: { type: "spoken", self: 3 } }); }}>Nailed it</button>
            <button onClick={() => { setDone(true); onAnswer({ correct: true, rating: "hard", data: { type: "spoken", self: 2 } }); }}>Partly</button>
            <button onClick={() => { setDone(true); onAnswer({ correct: false, data: { type: "spoken", self: 1 } }); }}>Missed it</button>
          </div>
        </div>
      ))}
      {ex.rubric && (done || !aiOn) && (
        <div className="feedback small"><b>A strong answer includes</b><ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{ex.rubric.map((r) => <li key={r}>{r}</li>)}</ul></div>
      )}
      {grade && (
        <div className={`feedback ${grade.score >= 6 ? "correct" : "wrong"} small`}>
          <div><b>Score {grade.score}/10</b></div>
          {grade.strengths.length > 0 && <div style={{ marginTop: 6 }}><b>Strengths:</b> {grade.strengths.join("; ")}</div>}
          {grade.improvements.length > 0 && <div style={{ marginTop: 6 }}><b>Improve:</b> {grade.improvements.join("; ")}</div>}
          <div style={{ marginTop: 6 }}><b>Model outline:</b> {grade.modelAnswerOutline}</div>
        </div>
      )}
    </div>
  );
}

function Flash({ card, onAnswer }: { card: Flashcard; onAnswer: (a: Answer) => void }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="stack">
      <div className="card flash" onClick={() => setFlipped((f) => !f)}>
        <div>
          <div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{flipped ? "answer" : "question · tap to flip"}</div>
          <Markdown text={flipped ? card.a : card.q} />
        </div>
      </div>
      {flipped && (
        <div className="row" style={{ justifyContent: "center" }}>
          <button className="btn-danger" onClick={() => onAnswer({ correct: false, rating: "again", xp: 0 })}>Again</button>
          <button onClick={() => onAnswer({ correct: true, rating: "hard", xp: 3 })}>Hard</button>
          <button className="btn-primary" onClick={() => onAnswer({ correct: true, rating: "good", xp: 5 })}>Good</button>
          <button onClick={() => onAnswer({ correct: true, rating: "easy", xp: 5 })}>Easy</button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ runner */

export default function ExerciseRunner({ items, title, onFinish }: { items: RunnerItem[]; title: string; onFinish?: () => void }) {
  const { attempt, toast } = useApp();
  const [queue, setQueue] = useState<RunnerItem[]>(items);
  const [idx, setIdx] = useState(0);
  const [answered, setAnswered] = useState<Answer | null>(null);
  const [stats, setStats] = useState({ correct: 0, wrong: 0, xp: 0 });
  const requeued = useRef(new Set<string>());
  const started = useRef(performance.now());
  const total = queue.length;
  const item = queue[idx];
  const ex = item?.kind === "exercise" ? exerciseById.get(item.id) : undefined;
  const card = item?.kind === "flashcard" ? flashcardById.get(item.id) : undefined;
  const unit = item ? unitById.get(item.unitId) : undefined;

  useEffect(() => { started.current = performance.now(); setAnswered(null); }, [idx]);

  const finished = idx >= total;
  const xpFor = (a: Answer) => a.xp ?? ex?.xp ?? 10;

  async function onAnswer(a: Answer) {
    if (!item || answered) return;
    setAnswered(a);
    const xp = a.correct ? xpFor(a) : 0;
    setStats((s) => ({ correct: s.correct + (a.correct ? 1 : 0), wrong: s.wrong + (a.correct ? 0 : 1), xp: s.xp + xp }));
    if (!a.correct && !requeued.current.has(item.id) && item.kind === "exercise") {
      requeued.current.add(item.id);
      setQueue((q) => [...q, { ...item, reason: "review" }]);
    }
    try {
      await attempt({ itemId: item.id, kind: item.kind, unitId: item.unitId, correct: a.correct, xp, rating: a.rating, ms: Math.round(performance.now() - started.current), data: a.data });
    } catch (e) {
      toast(`Could not save: ${e instanceof Error ? e.message : String(e)}`, "warn");
    }
    if (item.kind === "flashcard") setIdx((i) => i + 1);
  }

  const body = useMemo(() => {
    if (!item) return null;
    if (card) return <Flash key={item.id + idx} card={card} onAnswer={onAnswer} />;
    if (!ex) return <div className="muted">Missing exercise {item.id}</div>;
    switch (ex.type) {
      case "mcq": return <Mcq key={item.id + idx} ex={ex} onAnswer={onAnswer} />;
      case "fill": return <Fill key={item.id + idx} ex={ex} onAnswer={onAnswer} />;
      case "order": return <Order key={item.id + idx} ex={ex} onAnswer={onAnswer} />;
      case "predict": return <Predict key={item.id + idx} ex={ex} onAnswer={onAnswer} />;
      case "bigo": return <BigO key={item.id + idx} ex={ex} onAnswer={onAnswer} />;
      case "fixbug":
      case "code": return <CodeEx key={item.id + idx} ex={ex} onAnswer={onAnswer} />;
      case "sql": return <SqlEx key={item.id + idx} ex={ex} onAnswer={onAnswer} />;
      case "spoken": return <Spoken key={item.id + idx} ex={ex} onAnswer={onAnswer} />;
      default: return <div className="muted">Unknown exercise type</div>;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.id, idx, ex, card]);

  if (total === 0)
    return (
      <div className="card center stack">
        <h2>Nothing to practise here yet</h2>
        <p className="muted">Everything in this set is done, or the content is still being written.</p>
        <Link className="btn" to="/">Home</Link>
      </div>
    );

  if (finished)
    return (
      <div className="card center stack exercise">
        <div style={{ fontSize: "3rem" }}>{stats.wrong === 0 ? "🏆" : stats.correct >= stats.wrong ? "💪" : "🧠"}</div>
        <h2>{title} done</h2>
        <div className="row" style={{ justifyContent: "center" }}>
          <span className="pill ok">✅ {stats.correct} right</span>
          <span className="pill danger">❌ {stats.wrong} wrong</span>
          <span className="pill gold">+{stats.xp} XP</span>
        </div>
        <p className="muted small">Wrong answers were re-queued once here and will come back in spaced review.</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <Link className="btn btn-primary" to="/" onClick={onFinish}>Home</Link>
          <Link className="btn" to="/path">Path</Link>
        </div>
      </div>
    );

  const labelFor: Record<string, string> = { mcq: "Pick one", fill: "Fill the blank", order: "Put in order", predict: "Predict the output", bigo: "Pick the Big-O", fixbug: "Fix the bug", code: "Write the code", sql: "Write the query", spoken: "Answer aloud" };

  return (
    <div className="exercise stack">
      <div className="session-bar">
        <Link to="/" className="btn btn-sm btn-ghost" title="Quit">✕</Link>
        <div className="bar"><i style={{ width: `${(idx / total) * 100}%` }} /></div>
        <span className="small muted">{idx + 1}/{total}</span>
      </div>
      <div className="card stack">
        <div className="row between tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}>
          <span>{card ? "Flashcard" : labelFor[ex?.type ?? ""] ?? "Exercise"}{item?.reason === "review" ? " · review" : ""}</span>
          <span>{unit?.icon} {unit?.title}</span>
        </div>
        {ex && ex.type !== "spoken" && <div className="prompt"><Markdown text={ex.prompt} /></div>}
        {ex && ex.type === "spoken" && ex.prompt && ex.prompt !== ex.question && <div className="muted small"><Markdown text={ex.prompt} /></div>}
        {body}
        {answered && item?.kind === "exercise" && (
          <div className={`feedback ${answered.correct ? "correct" : "wrong"}`}>
            <b>{answered.correct ? "Correct." : "Not quite."}</b>
            {ex?.explanation && <Markdown text={ex.explanation} />}
            <button className="btn-primary" style={{ marginTop: 8 }} onClick={() => setIdx((i) => i + 1)} autoFocus>Continue →</button>
          </div>
        )}
      </div>
    </div>
  );
}
