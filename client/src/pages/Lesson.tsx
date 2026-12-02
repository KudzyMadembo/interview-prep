import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../state";
import { lessonById, lessonsFor, loadLesson, problemsFor, unitById } from "../content";
import type { Lesson as LessonRecord } from "../types";
import Markdown, { headingsOf } from "../components/Markdown";
import Chat from "../components/Chat";
import Video from "../components/Video";
import LessonCheck from "../components/LessonCheck";
import BitePlayer from "../components/BitePlayer";

type StepId = "read" | "watch" | "check";
const LABEL: Record<StepId, string> = { watch: "🎬 Watch", read: "📖 Read", check: "✅ Check" };

/** A lesson is a short session: watch a lecture that introduces the idea, read the full explanation, then prove you understood it. */
export default function Lesson() {
  const { lessonId = "" } = useParams();
  const { state, lessonDone } = useApp();
  const lesson = lessonById.get(lessonId);
  const [full, setFull] = useState<LessonRecord | undefined>();
  const [picked, setStep] = useState<StepId | null>(null);
  useEffect(() => {
    let live = true;
    setFull(undefined);
    setStep(null);
    window.scrollTo({ top: 0 });
    void loadLesson(lessonId).then((l) => live && setFull(l));
    return () => {
      live = false;
    };
  }, [lessonId]);
  if (!lesson || !state) return <div className="card">Unknown lesson.</div>;
  const unit = unitById.get(lesson.unitId);
  const practice = problemsFor(lesson.unitId).slice(0, 6);
  const siblings = lessonsFor(lesson.unitId);
  const idx = siblings.findIndex((l) => l.id === lesson.id);
  const next = siblings[idx + 1];
  const done = state.progress.find((p) => p.item_id === lesson.id)?.status === "done";
  const video = full?.video ?? null;
  const questions = full?.check ?? [];
  // The lesson index knows whether a video exists before the full lesson loads, so the first step is right immediately.
  const steps: StepId[] = [...(lesson.hasVideo ? (["watch"] as StepId[]) : []), "read", ...(lesson.hasCheck ? (["check"] as StepId[]) : [])];
  const step: StepId = picked ?? steps[0];
  const after = (s: StepId): StepId | undefined => steps[steps.indexOf(s) + 1];
  const sections = full ? headingsOf(full.body) : [];
  const bites = full?.bites ?? [];
  const words = full ? (bites.length ? bites.map((b) => b.body).join(" ") : full.body).replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length : 0;
  const minutes = Math.max(1, Math.round(words / 200));
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const go = (s: StepId) => {
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const nextLink = next ? (
    <Link className="btn" to={`/lesson/${next.id}`}>Next lesson: {next.title} →</Link>
  ) : (
    <Link className="btn" to={`/practice?mode=unit&unit=${lesson.unitId}`}>⚡ Practice this unit</Link>
  );

  return (
    <div className="grid" style={{ gridTemplateColumns: "minmax(0, 1fr)", maxWidth: 820, margin: "0 auto" }}>
      <div className="card">
        <div className="row between">
          <div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}>
            <Link to={`/unit/${lesson.unitId}`}>{unit?.title}</Link> · lesson {idx + 1} of {siblings.length}
          </div>
          {done && <span className="pill ok">✓ Passed</span>}
        </div>
        <h1>{lesson.title}</h1>
        <p className="muted">{lesson.summary}</p>
        {steps.length > 1 && (
          <div className="steps">
            {steps.map((s) => (
              <button key={s} className={`step ${s === step ? "active" : ""} ${done && s === "check" ? "done" : ""}`} onClick={() => go(s)}>
                {LABEL[s]}
              </button>
            ))}
          </div>
        )}

        {step === "read" && full && bites.length > 0 && (
          <>
            <div className="small muted" style={{ marginBottom: 6 }}>📖 {bites.length} bite-size parts · about {minutes} min · each ends with a quick question</div>
            <BitePlayer
              key={lesson.id}
              lessonId={lesson.id}
              bites={bites}
              glossary={full.glossary ?? []}
              finishLabel={after("read") === "check" ? "Done reading: check my understanding →" : done ? "Done ✓" : "✓ Finish lesson (+15 XP)"}
              onFinish={() => {
                if (after("read") === "check") go("check");
                else if (!done) void lessonDone(lesson.id, lesson.unitId);
              }}
            />
            {done && <div className="row" style={{ marginTop: 10 }}>{nextLink}</div>}
          </>
        )}

        {step === "read" && !(full && bites.length > 0) && (
          <>
            {full && (
              <div className="row small muted" style={{ marginBottom: 10 }}>
                <span>📖 About {minutes} min read</span>
                {sections.length > 2 && (
                  <details className="toc">
                    <summary>Sections</summary>
                    <ol>
                      {sections.map((h) => (
                        <li key={h.id}><a href={`#${h.id}`} onClick={(e) => { e.preventDefault(); jump(h.id); }}>{h.title}</a></li>
                      ))}
                    </ol>
                  </details>
                )}
              </div>
            )}
            {full && full.keyPoints?.length > 0 && (
              <div className="feedback" style={{ marginBottom: 14 }}>
                <b>Key points</b>
                <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
                  {full.keyPoints.map((k, i) => <li key={i}>{k}</li>)}
                </ul>
              </div>
            )}
            {full ? <Markdown text={full.body} anchors className="lesson-body" /> : <p className="muted">Loading lesson…</p>}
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
              <button className="btn-sm" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ Top</button>
              {after("read") === "check" && <button className="btn-primary" onClick={() => go("check")}>Next: check your understanding →</button>}
              {full && !after("read") && !done && <button className="btn-primary" onClick={() => void lessonDone(lesson.id, lesson.unitId)}>✓ Mark as read (+15 XP)</button>}
              {(done || (full && !after("read"))) && nextLink}
            </div>
          </>
        )}

        {step === "watch" && (
          <div className="stack">
            <p className="small muted">Start here: a short lecture that introduces the idea. Don't worry if parts go fast; the reading that follows explains every step slowly, with worked examples.</p>
            {video ? <Video video={video} /> : <p className="muted">Loading video…</p>}
            <hr />
            <div className="row">
              <button className="btn-primary" onClick={() => go("read")}>I've watched it: now read the lesson →</button>
              <button className="btn-sm btn-ghost" onClick={() => go("read")}>Skip the video</button>
              {done && nextLink}
            </div>
          </div>
        )}

        {step === "check" && questions.length > 0 && full && (
          <div className="stack">
            <p className="small muted">Three questions, answered aloud or typed. An average of 6/10 passes the lesson and earns the XP; anything less sends you back to the text with the gaps named.</p>
            <LessonCheck key={lesson.id} lesson={full} questions={questions} passed={done} onPass={async () => { await lessonDone(lesson.id, lesson.unitId); }} />
            <hr />
            <div className="row">
              <button className="btn-sm" onClick={() => go("read")}>← Re-read</button>
              {video && <button className="btn-sm" onClick={() => go("watch")}>← Re-watch</button>}
              {done && nextLink}
            </div>
          </div>
        )}
      </div>
      {practice.length > 0 && (
        <div className="card">
          <h2>💻 Code it yourself</h2>
          <p className="small muted">Coding problems from {unit?.title ?? "this unit"}. Each opens the editor straight away; your code runs in the browser against real tests.</p>
          <div className="list">
            {practice.map((p) => {
              const st = state?.progress.find((r) => r.item_id === p.id);
              return (
                <Link key={p.id} to={`/problem/${p.id}?mode=code`} className="item">
                  <span className="status">{(st?.step ?? 0) >= 3 ? "🟢" : st ? "🟡" : "○"}</span>
                  <span style={{ flex: 1 }}><b>{p.title}</b> <span className={`badge-diff ${p.difficulty}`}>{p.difficulty}</span></span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
      <div className="card">
        <h2>🤖 Ask the coach</h2>
        <Chat role="tutor" compact placeholder="Something unclear? Ask." context={{ lesson: lesson.title, unit: unit?.title, summary: lesson.summary, keyPoints: full?.keyPoints }} />
      </div>
    </div>
  );
}
