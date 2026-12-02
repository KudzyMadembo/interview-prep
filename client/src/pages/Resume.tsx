import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../state";
import Chat from "../components/Chat";
import { behavioural } from "../content";

export default function Resume() {
  const { state, setSettings, toast } = useApp();
  const [text, setText] = useState(state?.settings.resumeText ?? "");
  const [grilling, setGrilling] = useState(false);
  const [company, setCompany] = useState("general");
  if (!state) return null;
  const saved = state.settings.resumeText ?? "";

  return (
    <div className="grid grid-2" style={{ maxWidth: 1000, margin: "0 auto" }}>
      <div className="card stack">
        <h2>📄 Your resume</h2>
        <p className="small muted">Paste the text of your resume. The coach grills you on it the way Mupiwa described: what exactly did you build, what were the numbers, and how would it work for 100 million users.</p>
        <textarea rows={14} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your resume text here (projects, roles, bullet points)…" />
        <div className="row">
          <button className="btn-primary" onClick={() => setSettings({ resumeText: text }).then(() => toast("Resume saved"))} disabled={text === saved}>Save</button>
          <span className="tiny muted">{text.length} characters · stored only in your local database</span>
        </div>
        <hr />
        <h3>Prepare STAR stories</h3>
        <p className="small muted">Pick 6 to 8 stories that each cover several of these. Practise them aloud in behavioural mocks.</p>
        <ul className="small" style={{ paddingLeft: 18 }}>
          {["A hard technical problem you solved", "A time you disagreed and how it ended", "A failure and what you changed", "Leading or unblocking a team", "Learning something fast under a deadline", "Handling ambiguous requirements", "A data-driven decision you drove", "Receiving tough feedback"].map((s) => <li key={s}>{s}</li>)}
        </ul>
        <Link className="btn btn-sm" to="/mock?type=behavioural">Behavioural mock</Link>
        <div className="tiny muted">{behavioural.length} questions in the bank.</div>
      </div>
      <div className="card stack">
        <h2>🎙️ Resume grilling</h2>
        {!grilling ? (
          <>
            <label className="small">Interviewer persona
              <select value={company} onChange={(e) => setCompany(e.target.value)}>
                {["general", "google", "meta", "amazon", "microsoft", "apple"].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <button className="btn-primary" disabled={!saved} onClick={() => setGrilling(true)}>Start grilling (voice)</button>
            {!saved && <div className="tiny muted">Save your resume first.</div>}
          </>
        ) : (
          <Chat
            role="resume"
            company={company}
            voice
            context={{ resume: saved }}
            intro="Say hello to begin. The interviewer picks a project and digs in. Say 'I'm done' to finish."
            placeholder="Answer aloud with the mic, or type…"
          />
        )}
      </div>
    </div>
  );
}
