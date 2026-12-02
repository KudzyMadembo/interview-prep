import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { glossary } from "virtual:glossary";

/** Every term from every lesson, in plain English, searchable, each linked to the lessons that teach it. */
export default function Words() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") ?? "";
  const needle = q.trim().toLowerCase();
  const shown = useMemo(
    () => (needle ? glossary.filter((g) => g.term.toLowerCase().includes(needle) || g.meaning.toLowerCase().includes(needle)) : glossary),
    [needle],
  );
  const letters = useMemo(() => [...new Set(shown.map((g) => (/[a-z]/i.test(g.term[0]) ? g.term[0].toUpperCase() : "#")))], [shown]);

  return (
    <div className="stack" style={{ gap: 16, maxWidth: 820, margin: "0 auto" }}>
      <div className="card stack">
        <h1 style={{ margin: 0 }}>📚 Words</h1>
        <div className="muted small">Every term used in the lessons, explained in plain English. {glossary.length} words so far.</div>
        <input autoFocus placeholder="Look up a word, e.g. index, latency, p-value…" value={q} onChange={(e) => setSp(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
        {!needle && letters.length > 1 && (
          <div className="row tiny" style={{ gap: 4, flexWrap: "wrap" }}>
            {letters.map((L) => <a key={L} href={`#letter-${L}`} onClick={(e) => { e.preventDefault(); document.getElementById(`letter-${L}`)?.scrollIntoView({ behavior: "smooth" }); }} className="pill">{L}</a>)}
          </div>
        )}
      </div>
      <div className="card">
        {shown.length === 0 && <div className="muted">No word matches "{q}". Try a shorter search.</div>}
        <dl className="dictionary">
          {shown.map((g, i) => {
            const L = /[a-z]/i.test(g.term[0]) ? g.term[0].toUpperCase() : "#";
            const first = i === 0 || (/[a-z]/i.test(shown[i - 1].term[0]) ? shown[i - 1].term[0].toUpperCase() : "#") !== L;
            return (
              <div key={g.term} id={first ? `letter-${L}` : undefined}>
                <dt>{g.term}</dt>
                <dd>
                  {g.meaning}
                  <div className="tiny muted" style={{ marginTop: 4 }}>
                    Taught in {g.lessons.slice(0, 3).map((l, k) => <span key={l.id}>{k > 0 && " · "}<Link to={`/lesson/${l.id}`}>{l.title}</Link></span>)}
                    {g.lessons.length > 3 && ` and ${g.lessons.length - 3} more`}
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
