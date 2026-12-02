import { useRef, useState } from "react";
import { useApp } from "../state";
import { api } from "../api";
import { canListen, listen } from "../lib/speech";
import type { Listener } from "../lib/speech";
import type { CheckQuestion, Lesson } from "../types";
import Markdown from "./Markdown";

type Grade = { score: number; strengths: string[]; improvements: string[]; modelAnswerOutline: string };
export const PASS_SCORE = 6;

/**
 * Asks the lesson's understanding questions one at a time. With the AI coach on, each answer is
 * graded 0-10 against the rubric; otherwise the rubric is shown and the learner rates themself.
 * Passing (average 6+) calls onPass once.
 */
export default function LessonCheck({ lesson, questions, passed, onPass }: { lesson: Lesson; questions: CheckQuestion[]; passed: boolean; onPass: () => Promise<void> | void }) {
  const { state, toast } = useApp();
  const aiOn = Boolean(state?.ai.configured);
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const l = useRef<Listener | null>(null);
  const q = questions[i];
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  const pass = finished && avg >= PASS_SCORE;

  function mic() {
    if (listening) {
      l.current?.stop();
      return;
    }
    const base = text;
    const x = listen((t) => setText((base + " " + t).trim()), () => undefined, () => setListening(false), (e) => {
      setListening(false);
      toast(`Microphone: ${e}`, "warn");
    });
    if (!x) {
      toast("Speech recognition is not supported here; type instead.", "warn");
      return;
    }
    l.current = x;
    setListening(true);
  }

  async function submit() {
    if (!q || !text.trim()) return;
    setBusy(true);
    try {
      const r = await api.grade<Grade>("check", { lesson: lesson.title, keyPoints: lesson.keyPoints, question: q.q, rubric: q.rubric, answer: text.slice(0, 4000) });
      setGrade(r.result);
    } catch (e) {
      toast(e instanceof Error ? e.message : String(e), "warn");
    } finally {
      setBusy(false);
    }
  }

  function selfRate(score: number) {
    setGrade({ score, strengths: [], improvements: [], modelAnswerOutline: "" });
  }

  async function next() {
    if (!grade) return;
    const all = [...scores, grade.score];
    setScores(all);
    setGrade(null);
    setText("");
    if (i + 1 < questions.length) {
      setI(i + 1);
      return;
    }
    setFinished(true);
    const finalAvg = all.reduce((a, b) => a + b, 0) / all.length;
    if (finalAvg >= PASS_SCORE && !passed) await onPass();
  }

  function retry() {
    setI(0);
    setScores([]);
    setGrade(null);
    setText("");
    setFinished(false);
  }

  if (finished) {
    return (
      <div className={`feedback ${pass ? "correct" : "wrong"} stack`}>
        <div>
          <b>{pass ? "Passed." : "Not yet."}</b> Average {avg.toFixed(1)}/10 over {scores.length} questions{pass ? (passed ? "." : " · +15 XP") : ` · needs ${PASS_SCORE}+.`}
        </div>
        <div className="row small">
          {scores.map((s, k) => (
            <span key={k} className={`pill ${s >= PASS_SCORE ? "ok" : "danger"}`}>Q{k + 1}: {s}/10</span>
          ))}
        </div>
        {!pass && <div className="small muted">Re-read the key points or re-watch the lecture, then try again. Your weakest question is a good place to start.</div>}
        <div className="row">
          <button className={pass ? "btn-sm" : "btn-primary"} onClick={retry}>{pass ? "Do it again" : "Try again"}</button>
        </div>
      </div>
    );
  }
  if (!q) return null;

  return (
    <div className="stack">
      <div className="row between small muted">
        <span>Question {i + 1} of {questions.length}</span>
        <span>{aiOn ? "Graded by the AI coach" : "AI coach off: rate yourself against the rubric"}</span>
      </div>
      <div className="prompt"><Markdown text={q.q} /></div>
      <div className="row" style={{ alignItems: "flex-start" }}>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} placeholder="Explain it as you would to an interviewer: the idea, why it works, one example. Speak with the mic or type." disabled={Boolean(grade)} style={{ flex: 1 }} />
        {canListen() && <button className={`mic ${listening ? "on" : ""}`} onClick={mic} disabled={Boolean(grade)}>🎤</button>}
      </div>
      {!grade && (aiOn ? (
        <div className="row">
          <button className="btn-primary" disabled={busy || !text.trim()} onClick={() => void submit()}>{busy ? "Grading…" : "Submit answer"}</button>
        </div>
      ) : (
        <div className="stack">
          <div className="feedback small"><b>A strong answer covers</b><ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{q.rubric.map((r) => <li key={r}>{r}</li>)}</ul></div>
          <div className="row">
            <button onClick={() => selfRate(9)}>Nailed it</button>
            <button onClick={() => selfRate(6)}>Mostly</button>
            <button onClick={() => selfRate(2)}>Missed it</button>
          </div>
        </div>
      ))}
      {grade && (
        <div className={`feedback ${grade.score >= PASS_SCORE ? "correct" : "wrong"} small stack`}>
          <div><b>Score {grade.score}/10</b></div>
          {grade.strengths.length > 0 && <div><b>Good:</b> {grade.strengths.join("; ")}</div>}
          {grade.improvements.length > 0 && <div><b>Improve:</b> {grade.improvements.join("; ")}</div>}
          {grade.modelAnswerOutline && <div><b>A strong answer:</b> {grade.modelAnswerOutline}</div>}
          {aiOn && <div><b>Rubric:</b> {q.rubric.join(" · ")}</div>}
          <div className="row"><button className="btn-primary" onClick={() => void next()}>{i + 1 < questions.length ? "Next question →" : "See result"}</button></div>
        </div>
      )}
    </div>
  );
}
