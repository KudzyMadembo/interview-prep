import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../state";
import { lessonById, lessonsFor, loadLesson, unitById } from "../content";
import type { Lesson as LessonRecord } from "../types";
import Markdown from "../components/Markdown";
import Chat from "../components/Chat";

export default function Lesson() {
  const { lessonId = "" } = useParams();
  const { state, lessonDone } = useApp();
  const lesson = lessonById.get(lessonId);
  const [full, setFull] = useState<LessonRecord | undefined>();
  useEffect(() => {
    let live = true;
    setFull(undefined);
    void loadLesson(lessonId).then((l) => live && setFull(l));
    return () => {
      live = false;
    };
  }, [lessonId]);
  if (!lesson || !state) return <div className="card">Unknown lesson.</div>;
  const unit = unitById.get(lesson.unitId);
  const siblings = lessonsFor(lesson.unitId);
  const idx = siblings.findIndex((l) => l.id === lesson.id);
  const next = siblings[idx + 1];
  const done = state.progress.find((p) => p.item_id === lesson.id)?.status === "done";

  return (
    <div className="grid" style={{ gridTemplateColumns: "minmax(0, 1fr)", maxWidth: 820, margin: "0 auto" }}>
      <div className="card">
        <div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}>
          <Link to={`/unit/${lesson.unitId}`}>{unit?.title}</Link> · lesson {idx + 1} of {siblings.length}
        </div>
        <h1>{lesson.title}</h1>
        <p className="muted">{lesson.summary}</p>
        {lesson.keyPoints?.length > 0 && (
          <div className="feedback" style={{ marginBottom: 14 }}>
            <b>Key points</b>
            <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
              {lesson.keyPoints.map((k, i) => <li key={i}>{k}</li>)}
            </ul>
          </div>
        )}
        {full ? <Markdown text={full.body} /> : <p className="muted">Loading lesson…</p>}
        {full && full.resources?.length > 0 && (
          <>
            <hr />
            <h3>Go deeper</h3>
            <ul style={{ paddingLeft: 18 }}>
              {full.resources.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a> <span className="muted tiny">{r.type}{r.free === false ? " · paid" : ""}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <hr />
        <div className="row">
          {!done ? (
            <button className="btn-primary" onClick={() => void lessonDone(lesson.id, lesson.unitId)}>✓ Mark as read (+15 XP)</button>
          ) : (
            <span className="pill ok">✓ Read</span>
          )}
          {next ? <Link className="btn" to={`/lesson/${next.id}`}>Next: {next.title} →</Link> : <Link className="btn" to={`/practice?mode=unit&unit=${lesson.unitId}`}>⚡ Practice this unit</Link>}
        </div>
      </div>
      <div className="card">
        <h2>🤖 Ask the coach</h2>
        <Chat role="tutor" compact placeholder="Something unclear? Ask." context={{ lesson: lesson.title, unit: unit?.title, summary: lesson.summary, keyPoints: lesson.keyPoints }} />
      </div>
    </div>
  );
}
