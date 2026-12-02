import { useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../state";
import { problems, unitById, units } from "../content";
import { progressMap } from "../lib/path";
import { titleCase } from "../lib/util";

type Status = "new" | "tried" | "solved";
const STATUS_ICON: Record<Status, string> = { new: "○", tried: "🟡", solved: "🟢" };

/** The coding problem bank: every problem in one list, filterable, each one a click away from the editor. */
export default function Problems() {
  const { state } = useApp();
  const [sp, setSp] = useSearchParams();
  const nav = useNavigate();
  const q = sp.get("q") ?? "";
  const unit = sp.get("unit") ?? "";
  const diff = sp.get("diff") ?? "";
  const status = (sp.get("status") ?? "") as Status | "";

  const set = (k: string, v: string) => {
    const next = new URLSearchParams(sp);
    if (v) next.set(k, v); else next.delete(k);
    setSp(next, { replace: true });
  };

  const pm = useMemo(() => (state ? progressMap(state) : new Map()), [state]);
  const unitOrder = useMemo(() => new Map(units.map((u, i) => [u.id, i])), []);
  const statusOf = (id: string): Status => {
    const row = pm.get(id);
    if (!row) return "new";
    return (row.step ?? 0) >= 3 ? "solved" : "tried";
  };

  const all = useMemo(
    () => [...problems].sort((a, b) => (unitOrder.get(a.unitId) ?? 0) - (unitOrder.get(b.unitId) ?? 0) || (a.order ?? 0) - (b.order ?? 0)),
    [unitOrder],
  );
  const problemUnits = useMemo(() => units.filter((u) => all.some((p) => p.unitId === u.id)), [all]);
  const needle = q.trim().toLowerCase();
  const shown = all.filter(
    (p) =>
      (!unit || p.unitId === unit) &&
      (!diff || p.difficulty === diff) &&
      (!status || statusOf(p.id) === status) &&
      (!needle || p.title.toLowerCase().includes(needle) || p.pattern.toLowerCase().includes(needle)),
  );
  const solved = all.filter((p) => statusOf(p.id) === "solved").length;

  function random() {
    const pool = shown.filter((p) => statusOf(p.id) !== "solved");
    const pick = (pool.length ? pool : shown)[Math.floor(Math.random() * (pool.length || shown.length))];
    if (pick) nav(`/problem/${pick.id}?mode=code`);
  }

  if (!state) return null;
  return (
    <div className="stack" style={{ gap: 16, maxWidth: 1000, margin: "0 auto" }}>
      <div className="card stack">
        <div className="row between">
          <div>
            <h1 style={{ margin: 0 }}>💻 Coding practice</h1>
            <div className="muted small">{all.length} Python problems. Open one and start typing: Run checks the visible tests, Submit runs the hidden ones too.</div>
          </div>
          <div className="row">
            <span className="pill">🟢 {solved}/{all.length} solved</span>
            <button className="btn-primary" disabled={!shown.length} onClick={random}>🎲 Random problem</button>
          </div>
        </div>
        <div className="bar"><i style={{ width: `${(solved / Math.max(1, all.length)) * 100}%` }} /></div>
        <div className="bank-filters">
          <input placeholder="Search by name or pattern…" value={q} onChange={(e) => set("q", e.target.value)} />
          <select value={unit} onChange={(e) => set("unit", e.target.value)} aria-label="Unit">
            <option value="">All topics</option>
            {problemUnits.map((u) => <option key={u.id} value={u.id}>{u.icon} {u.title}</option>)}
          </select>
          <select value={diff} onChange={(e) => set("diff", e.target.value)} aria-label="Difficulty">
            <option value="">Any difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <select value={status} onChange={(e) => set("status", e.target.value)} aria-label="Status">
            <option value="">Any status</option>
            <option value="new">Not started</option>
            <option value="tried">Tried, not solved</option>
            <option value="solved">Solved</option>
          </select>
        </div>
        <div className="tiny muted">
          Showing {shown.length} of {all.length}. ○ not started · 🟡 tried · 🟢 code passes all tests. "Code" opens the editor straight away; "Interview" walks you through clarify, plan, code, edge cases and complexity.
        </div>
      </div>

      <div className="card">
        <div className="list">
          {shown.map((p) => {
            const st = statusOf(p.id);
            const u = unitById.get(p.unitId);
            return (
              <div key={p.id} className="item bank-row">
                <span className="status" title={st}>{STATUS_ICON[st]}</span>
                <Link to={`/problem/${p.id}?mode=code`} style={{ flex: 1, minWidth: 0, color: "inherit" }}>
                  <div><b>{p.title}</b> <span className={`badge-diff ${p.difficulty}`}>{p.difficulty}</span></div>
                  <div className="muted tiny">{u?.icon} {u?.title} · {titleCase(p.pattern)}</div>
                </Link>
                <span className="links">
                  <Link className="btn btn-sm btn-primary" to={`/problem/${p.id}?mode=code`}>Code</Link>
                  <Link className="btn btn-sm" to={`/problem/${p.id}`}>Interview</Link>
                </span>
              </div>
            );
          })}
          {shown.length === 0 && <div className="muted small">No problems match these filters.</div>}
        </div>
      </div>
    </div>
  );
}
