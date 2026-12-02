import { Link } from "react-router-dom";
import { useApp, useIsPhone } from "../state";
import Ring from "../components/Ring";
import { analystReadiness, buildSession, currentWeek, developerReadiness, levelFor, nextLesson, nextProblem, pathStatus } from "../lib/path";
import { lessonById, problemById, unitById } from "../content";
import { usd } from "../lib/util";

export default function Home() {
  const { state } = useApp();
  const phone = useIsPhone();
  if (!state) return null;
  const goal = Number(state.settings.dailyGoalXp ?? 100);
  const today = state.daily.find((d) => d.date === state.today);
  const xpToday = today?.xp ?? 0;
  const lvl = levelFor(state.totals.xp);
  const session = buildSession(state, { size: phone ? 8 : 12, snack: phone });
  const due = state.reviews.filter((r) => r.due <= state.today).length;
  const nl = nextLesson(state);
  const np = nextProblem(state);
  const week = currentWeek(state);
  const boss = state.mocks.find((m) => m.boss && m.week === week);
  const dev = developerReadiness(state);
  const ana = analystReadiness(state);
  const cur = pathStatus(state).find((p) => p.current);
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  // 12-week heatmap
  const days: { date: string; xp: number }[] = [];
  const d = new Date();
  for (let i = 83; i >= 0; i--) {
    const x = new Date(d);
    x.setDate(d.getDate() - i);
    const key = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
    days.push({ date: key, xp: state.daily.find((r) => r.date === key)?.xp ?? 0 });
  }
  const level = (xp: number) => (xp === 0 ? "" : xp < goal * 0.5 ? "l1" : xp < goal ? "l2" : xp < goal * 2 ? "l3" : "l4");

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card">
        <div className="row between">
          <div>
            <h1 style={{ marginBottom: 4 }}>{greet}, Kudzai.</h1>
            <div className="muted">
              Week {week} of 8 · {cur ? <>now on <Link to={`/unit/${cur.unit.id}`}>{cur.unit.title}</Link></> : "path complete"}
            </div>
          </div>
          <div className="row">
            <Ring value={xpToday / goal} label={`${xpToday}`} color={xpToday >= goal ? "var(--ok)" : "var(--accent)"} />
            <div className="small muted">
              <div><b style={{ color: "var(--text)" }}>{xpToday}</b> / {goal} XP today</div>
              <div>🔥 {state.streak}-day streak</div>
              <div>⭐ Level {lvl.level} · {lvl.into}/{lvl.need}</div>
            </div>
          </div>
        </div>
        <div className="row" style={{ marginTop: 14 }}>
          <Link className="btn btn-primary btn-lg" to={`/practice?mode=daily`}>⚡ Today's session · {session.length} items</Link>
          <Link className="btn" to="/practice?mode=snack">🍪 5-minute snack</Link>
          {due > 0 && <Link className="btn" to="/review">🔁 {due} due for review</Link>}
        </div>
      </div>

      <div className="grid grid-3">
        <div className="card">
          <h2>📖 Next lesson</h2>
          {nl ? (
            <>
              <div><b>{lessonById.get(nl.lessonId)?.title}</b></div>
              <div className="muted small">{unitById.get(nl.unitId)?.title}</div>
              <Link className="btn btn-sm" style={{ marginTop: 10 }} to={`/lesson/${nl.lessonId}`}>Read</Link>
            </>
          ) : (
            <div className="muted">All unlocked lessons read.</div>
          )}
        </div>
        <div className="card">
          <h2>🧩 Next problem</h2>
          {np ? (
            <>
              <div><b>{problemById.get(np.problemId)?.title}</b> <span className={`badge-diff ${problemById.get(np.problemId)?.difficulty}`}>{problemById.get(np.problemId)?.difficulty}</span></div>
              <div className="muted small">{unitById.get(np.unitId)?.title}</div>
              <Link className="btn btn-sm" style={{ marginTop: 10 }} to={`/problem/${np.problemId}`}>Solve</Link>
            </>
          ) : (
            <div className="muted">No unlocked problems left.</div>
          )}
        </div>
        <div className="card">
          <h2>👹 Week {week} boss mock</h2>
          {boss?.passed ? (
            <div style={{ color: "var(--ok)" }}>Passed with {boss.score_total}/30. Week {week + 1} is open.</div>
          ) : boss ? (
            <div className="muted small">Last attempt {boss.score_total}/30, not passed yet. Needs 20+ with no item below 2.</div>
          ) : (
            <div className="muted small">Pass a mock interview this week to unlock week {week + 1}.</div>
          )}
          <Link className="btn btn-sm" style={{ marginTop: 10 }} to={`/mock?boss=${week}`}>Take the boss mock</Link>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>🎯 Readiness</h2>
          <div className="gauge" style={{ marginBottom: 10 }}>
            <Ring value={dev.score / 100} label={`${dev.score}`} size={72} />
            <div>
              <div><b>Software developer</b> <span className={`verdict ${dev.verdict === "not ready" ? "not" : dev.verdict}`}>{dev.verdict}</span></div>
              <div className="muted small">{dev.gates.filter((g) => g.met).length}/{dev.gates.length} hard gates met</div>
            </div>
          </div>
          <div className="gauge">
            <Ring value={ana.score / 100} label={`${ana.score}`} size={72} color="var(--purple)" />
            <div>
              <div><b>Data analyst</b> <span className={`verdict ${ana.verdict === "not ready" ? "not" : ana.verdict}`}>{ana.verdict}</span></div>
              <div className="muted small">{ana.gates.filter((g) => g.met).length}/{ana.gates.length} hard gates met</div>
            </div>
          </div>
          <Link className="btn btn-sm" style={{ marginTop: 12 }} to="/readiness">Details</Link>
        </div>
        <div className="card">
          <h2>📅 Last 12 weeks</h2>
          <div className="heat">
            {days.map((x) => (
              <i key={x.date} className={level(x.xp)} title={`${x.date}: ${x.xp} XP`} />
            ))}
          </div>
          <div className="row between small muted" style={{ marginTop: 10 }}>
            <span>{state.totals.xp} XP total · {state.totals.items} items</span>
            {state.ai.configured ? <span>🤖 {usd(state.ai.totalUsd)} spent on AI overall</span> : <span>🤖 AI coach off (no API key)</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
