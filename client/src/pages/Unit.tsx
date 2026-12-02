import { Link, useParams } from "react-router-dom";
import { useApp } from "../state";
import { behavioural, companies, designPrompts, exercisesFor, flashcardsFor, lessonsFor, problemsFor, unitById } from "../content";
import { progressMap, unitCompletion } from "../lib/path";
import { titleCase } from "../lib/util";

export default function Unit() {
  const { unitId = "" } = useParams();
  const { state } = useApp();
  const unit = unitById.get(unitId);
  if (!state || !unit) return <div className="card">Unknown unit.</div>;
  const pm = progressMap(state);
  const comp = unitCompletion(unit.id, pm);
  const lessons = lessonsFor(unit.id);
  const exercises = exercisesFor(unit.id);
  const problems = problemsFor(unit.id);
  const cards = flashcardsFor(unit.id);
  const exDone = exercises.filter((e) => ["done", "mastered"].includes(pm.get(e.id)?.status ?? "")).length;
  const stepLabel = ["", "clarified", "planned", "code passes", "edge cases", "complete"];

  return (
    <div className="stack" style={{ gap: 16 }}>
      <div className="card">
        <div className="row">
          <div style={{ fontSize: "2.2rem" }}>{unit.icon}</div>
          <div style={{ flex: 1 }}>
            <div className={`track track-${unit.track} tiny`} style={{ textTransform: "uppercase", letterSpacing: 1 }}>{unit.track} · week {unit.week}</div>
            <h1 style={{ margin: 0 }}>{unit.title}</h1>
            <div className="muted">{unit.summary}</div>
          </div>
        </div>
        <div className="row" style={{ marginTop: 12 }}>
          <div className="bar" style={{ flex: 1 }}><i style={{ width: `${comp.pct * 100}%` }} /></div>
          <span className="small muted">{comp.done}/{comp.total} · {Math.round(comp.pct * 100)}%</span>
        </div>
        {unit.mupiwa && (
          <blockquote className="md" style={{ marginTop: 12 }}>
            <div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}>Mupiwa said</div>
            {unit.mupiwa}
          </blockquote>
        )}
        <div className="row" style={{ marginTop: 10 }}>
          {exercises.length > 0 && <Link className="btn btn-primary" to={`/practice?mode=unit&unit=${unit.id}`}>⚡ Practice ({exDone}/{exercises.length} done)</Link>}
          {problems.length > 0 && <Link className="btn" to={`/problems?unit=${unit.id}`}>💻 Code the problems ({problems.length})</Link>}
          {cards.length > 0 && <Link className="btn" to={`/review?unit=${unit.id}`}>🃏 Flashcards ({cards.length})</Link>}
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>📖 Lessons</h2>
          <div className="list">
            {lessons.map((l) => {
              const done = pm.get(l.id)?.status === "done";
              return (
                <Link key={l.id} to={`/lesson/${l.id}`} className="item">
                  <span className="status">{done ? "✅" : "○"}</span>
                  <span style={{ flex: 1 }}>
                    <div><b>{l.title}</b> <span className="tiny muted">{l.hasVideo ? "🎬 " : ""}📖{l.hasCheck ? " ✅" : ""}</span></div>
                    <div className="muted small">{l.summary}</div>
                  </span>
                </Link>
              );
            })}
            {lessons.length === 0 && <div className="muted small">No lessons written for this unit yet.</div>}
          </div>
        </div>

        {problems.length > 0 && (
          <div className="card">
            <h2>🧩 Coding problems</h2>
            <div className="list">
              {problems.map((p) => {
                const row = pm.get(p.id);
                const step = row?.step ?? 0;
                return (
                  <div key={p.id} className="item bank-row">
                    <span className="status">{step >= 5 ? "✅" : step >= 3 ? "🟢" : row ? "🟡" : "○"}</span>
                    <Link to={`/problem/${p.id}`} style={{ flex: 1, minWidth: 0, color: "inherit" }}>
                      <b>{p.title}</b> <span className={`badge-diff ${p.difficulty}`}>{p.difficulty}</span>
                      <div className="muted tiny">{titleCase(p.pattern)}{step ? ` · ${stepLabel[step]}` : ""}{row?.status === "failed" ? " · re-queued" : ""}</div>
                    </Link>
                    <span className="links"><Link className="btn btn-sm" to={`/problem/${p.id}?mode=code`} title="Open the editor straight away">💻 Code</Link></span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {unit.pillar === "design" && (
          <div className="card">
            <h2>🏗️ Design prompts</h2>
            <div className="list">
              {designPrompts
                .filter((d) => (unit.id === "system-design-fundamentals" ? d.level === "intro" : d.level !== "intro"))
                .map((d) => (
                  <Link key={d.id} to={`/mock?type=design&prompt=${d.id}`} className="item">
                    <span className="status">📐</span>
                    <span style={{ flex: 1 }}>
                      <b>{d.title}</b> <span className="pill tiny">{d.level}</span>
                      <div className="muted tiny">{d.scaleNumbers?.[0]}</div>
                    </span>
                  </Link>
                ))}
            </div>
            <p className="tiny muted" style={{ marginTop: 10 }}>Opens a design mock interview with that prompt.</p>
          </div>
        )}

        {unit.id === "company-prep" && (
          <div className="card">
            <h2>🏢 Companies</h2>
            <div className="list">
              {companies.map((c) => (
                <details key={c.id} className="item" style={{ display: "block" }}>
                  <summary style={{ cursor: "pointer", fontWeight: 700 }}>{c.name}</summary>
                  <div className="small" style={{ marginTop: 8 }}>
                    <div><b>Process:</b> {c.process.join(" → ")}</div>
                    <div style={{ marginTop: 6 }}><b>Coding:</b> {c.codingStyle}</div>
                    <div style={{ marginTop: 6 }}><b>Design:</b> {c.designStyle}</div>
                    <div style={{ marginTop: 6 }}><b>Behavioural:</b> {c.behavioural}</div>
                    <div style={{ marginTop: 6 }}><b>Analyst roles:</b> {c.analystNotes}</div>
                    <div style={{ marginTop: 6 }}><b>New-grad bar:</b> {c.newGradBar}</div>
                    <div className="muted tiny" style={{ marginTop: 6 }}>
                      {c.sources?.map((s) => (
                        <a key={s.url} href={s.url} target="_blank" rel="noreferrer" style={{ marginRight: 8 }}>{s.title}</a>
                      ))}
                    </div>
                    <div style={{ marginTop: 8 }}>
                      <Link className="btn btn-sm" to={`/mock?type=behavioural&company=${c.id}`}>Behavioural mock as {c.name}</Link>
                    </div>
                  </div>
                </details>
              ))}
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>{behavioural.length} behavioural questions in the bank, used by behavioural mocks and spoken exercises.</p>
          </div>
        )}
      </div>
    </div>
  );
}
