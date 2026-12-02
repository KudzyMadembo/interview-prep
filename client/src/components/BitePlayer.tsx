import { useEffect, useRef, useState } from "react";
import type { GlossaryTerm, LessonBite } from "../types";
import Markdown from "./Markdown";

const YAY = ["Nice! 🎉", "Spot on! ✨", "Yes! 🙌", "Nailed it! 🎯", "Exactly! 💡"];
const OOPS = ["Not quite. Here's the trick 👇", "Close! Look at this 👇", "Good guess. Here's why 👇"];

function load(key: string): number {
  try { return Number(localStorage.getItem(key) ?? 0) || 0; } catch { return 0; }
}
function save(key: string, v: number): void {
  try { localStorage.setItem(key, String(v)); } catch { /* storage blocked: fine */ }
}

/**
 * Plays a lesson one bite at a time: a progress bar, one small idea per screen, and a quick
 * tap-to-answer question that must be tried before moving on. Remembers where you stopped.
 */
export default function BitePlayer({ lessonId, bites, glossary = [], onFinish, finishLabel }: { lessonId: string; bites: LessonBite[]; glossary?: GlossaryTerm[]; onFinish: () => void; finishLabel: string }) {
  const key = `bite:${lessonId}`;
  const [i, setI] = useState(() => Math.min(load(key), bites.length - 1));
  const [seen, setSeen] = useState(() => Math.min(load(key), bites.length - 1));
  const [picked, setPicked] = useState<number | null>(null);
  const [allOnOne, setAllOnOne] = useState(false);
  const [wordsOpen, setWordsOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const meaning = new Map(glossary.map((g) => [g.term.toLowerCase(), g]));
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
  const shownWords = sorted.filter((g) => !filter.trim() || (g.term + " " + g.meaning).toLowerCase().includes(filter.trim().toLowerCase()));
  const newWords = (b: LessonBite) => (b.words ?? []).map((w) => meaning.get(w.toLowerCase())).filter((g): g is GlossaryTerm => Boolean(g));
  const wordCard = (b: LessonBite) => {
    const ws = newWords(b);
    if (!ws.length) return null;
    return (
      <div className="new-words">
        <div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}>🆕 New words</div>
        <dl>{ws.map((g) => <div key={g.term}><dt>{g.term}</dt><dd>{g.meaning}</dd></div>)}</dl>
      </div>
    );
  };
  const explainCard = (b: LessonBite) =>
    b.explain ? (
      <div className="wwh">
        <div><span className="wwh-label">🤔 What is it?</span><Markdown text={b.explain.what} /></div>
        <div><span className="wwh-label">⚙️ How does it work?</span><Markdown text={b.explain.how} /></div>
        <div><span className="wwh-label">💡 Why does it matter?</span><Markdown text={b.explain.why} /></div>
      </div>
    ) : null;
  const wordList = glossary.length > 0 && wordsOpen && (
    <div className="word-list">
      <div className="row">
        <b style={{ flex: 1 }}>📚 Words in this lesson ({glossary.length})</b>
        <button className="btn-sm btn-ghost" onClick={() => setWordsOpen(false)}>Close</button>
      </div>
      <input placeholder="Look up a word…" value={filter} onChange={(e) => setFilter(e.target.value)} />
      <dl>{shownWords.map((g) => <div key={g.term}><dt>{g.term}</dt><dd>{g.meaning}</dd></div>)}</dl>
      {shownWords.length === 0 && <div className="small muted">No word matches "{filter}".</div>}
    </div>
  );
  const top = useRef<HTMLDivElement>(null);
  const bite = bites[i];
  const quiz = bite.quiz;
  const answered = !quiz || picked !== null;
  const right = quiz && picked === quiz.answer;
  const last = i === bites.length - 1;

  useEffect(() => { save(key, i); setSeen((s) => Math.max(s, i)); }, [key, i]);

  const go = (n: number) => {
    setPicked(null);
    setI(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (allOnOne) {
    return (
      <div className="stack">
        <div className="row">
          <button className="btn-sm" onClick={() => setAllOnOne(false)}>← Back to bite-by-bite</button>
          {glossary.length > 0 && <button className="btn-sm" onClick={() => setWordsOpen((o) => !o)}>📚 Word list ({glossary.length})</button>}
        </div>
        {wordList}
        {bites.map((b, k) => (
          <section key={k} className="bite-block">
            <h2>{b.emoji} {b.title}</h2>
            {explainCard(b)}
            <Markdown text={b.body} className="lesson-body" />
            {wordCard(b)}
            {b.quiz && (
              <details className="small"><summary>Quick question: {b.quiz.q}</summary><p><b>{b.quiz.options[b.quiz.answer]}</b>. {b.quiz.why}</p></details>
            )}
          </section>
        ))}
        <div className="row"><button className="btn-primary" onClick={onFinish}>{finishLabel}</button></div>
      </div>
    );
  }

  return (
    <div className="bites" ref={top}>
      <div className="bite-progress" aria-label={`Bite ${i + 1} of ${bites.length}`}>
        {bites.map((b, k) => (
          <button key={k} title={`${b.emoji} ${b.title}`} className={`dot ${k === i ? "on" : ""} ${k < i || k <= seen ? "done" : ""}`} disabled={k > seen} onClick={() => go(k)} />
        ))}
      </div>
      <div className="row small muted" style={{ justifyContent: "space-between" }}>
        <span>Bite {i + 1} of {bites.length}</span>
        <span className="row" style={{ gap: 6 }}>
          {glossary.length > 0 && <button className="btn-sm" onClick={() => setWordsOpen((o) => !o)}>📚 Word list ({glossary.length})</button>}
          <button className="btn-sm btn-ghost" onClick={() => setAllOnOne(true)}>All on one page</button>
        </span>
      </div>
      {wordList}

      <h2 className="bite-title"><span className="bite-emoji">{bite.emoji}</span> {bite.title}</h2>
      {explainCard(bite)}
      <Markdown text={bite.body} className="lesson-body" />
      {wordCard(bite)}

      {quiz && (
        <div className="bite-quiz">
          <div className="tiny muted" style={{ textTransform: "uppercase", letterSpacing: 1 }}>Quick check</div>
          <div className="bite-q"><Markdown text={quiz.q} /></div>
          <div className="options">
            {quiz.options.map((o, k) => {
              const cls = picked === null ? "" : k === quiz.answer ? "correct" : k === picked ? "wrong" : "";
              return (
                <button key={k} className={`option ${cls}`} disabled={picked !== null} onClick={() => setPicked(k)}>
                  <Markdown text={o} />
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className={`feedback ${right ? "correct" : "wrong"}`}>
              <b>{right ? YAY[i % YAY.length] : OOPS[i % OOPS.length]}</b>
              <div style={{ marginTop: 6 }}><Markdown text={quiz.why} /></div>
              {!right && <button className="btn-sm" style={{ marginTop: 8 }} onClick={() => setPicked(null)}>Try again</button>}
            </div>
          )}
        </div>
      )}

      <div className="row bite-nav">
        <button className="btn-sm" disabled={i === 0} onClick={() => go(i - 1)}>← Back</button>
        <span className="right" />
        {!answered && <span className="tiny muted">Answer the question to continue</span>}
        {last
          ? <button className="btn-primary" disabled={!answered} onClick={onFinish}>{finishLabel}</button>
          : <button className="btn-primary" disabled={!answered} onClick={() => go(i + 1)}>Next →</button>}
      </div>
    </div>
  );
}
