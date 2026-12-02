import { Link } from "react-router-dom";
import { useApp } from "../state";
import { openWeeks, pathStatus } from "../lib/path";
import { api } from "../api";

const WEEK_THEMES: Record<number, string> = {
  1: "Data structures, Big-O, SQL basics, conduct habits",
  2: "Linked lists, binary search, trees, more SQL",
  3: "Heaps, graphs, resume defence, design foundations, statistics",
  4: "Backtracking, dynamic programming",
  5: "Harder patterns, worked designs, SDLC, testing, experiments, pandas",
  6: "AI tools, OOP, computing basics, metrics",
  7: "Company-specific prep, case studies, mock-heavy",
  8: "Weak spots, final mocks, rest",
};

export default function Path() {
  const { state, refresh, toast } = useApp();
  if (!state) return null;
  const status = pathStatus(state);
  const open = openWeeks(state);
  const weeks = [...new Set(status.map((s) => s.unit.week))].sort((a, b) => a - b);

  async function override(week: number) {
    const reason = window.prompt(`Override the week ${week} boss gate? This is recorded. Why?`);
    if (reason === null) return;
    await api.override(week, reason || "no reason given");
    toast(`Week ${week + 1} unlocked by override (recorded).`, "warn");
    await refresh();
  }

  return (
    <div className="path">
      <h1>Your path</h1>
      <p className="muted small">
        Units unlock in order once the previous one is half done. Each week ends with a boss mock interview that opens the next week.
        Tracks: <span className="track-developer">developer</span> · <span className="track-analyst">analyst</span> · core. Change tracks in Settings.
      </p>
      {weeks.map((w) => (
        <div key={w}>
          <div className="week-head">Week {w} · {WEEK_THEMES[w]}</div>
          {w > open && (
            <div className="card tight row between small" style={{ marginBottom: 8 }}>
              <span className="muted">🔒 Pass the week {w - 1} boss mock to unlock.</span>
              <span className="row">
                <Link className="btn btn-sm" to={`/mock?boss=${w - 1}`}>Boss mock</Link>
                {w === open + 1 && <button className="btn-sm btn-ghost" onClick={() => void override(w - 1)}>Override</button>}
              </span>
            </div>
          )}
          {status
            .filter((s) => s.unit.week === w)
            .map((s) => (
              <Link
                key={s.unit.id}
                to={s.unlocked ? `/unit/${s.unit.id}` : "#"}
                onClick={(e) => !s.unlocked && e.preventDefault()}
                className={`unit ${s.unlocked ? "" : "locked"} ${s.current ? "current" : ""} ${s.complete ? "complete" : ""}`}
              >
                <div className="icon">{s.complete ? "✅" : s.unlocked ? s.unit.icon : "🔒"}</div>
                <div>
                  <div className={`track track-${s.unit.track}`}>{s.unit.track}</div>
                  <div className="title">{s.unit.title}</div>
                  <div className="muted small">{s.unit.summary}</div>
                </div>
                <div className="small muted" style={{ textAlign: "right", minWidth: 70 }}>
                  <div><b style={{ color: "var(--text)" }}>{Math.round(s.completion.pct * 100)}%</b></div>
                  <div className="tiny">{s.completion.done}/{s.completion.total}</div>
                </div>
              </Link>
            ))}
        </div>
      ))}
    </div>
  );
}
