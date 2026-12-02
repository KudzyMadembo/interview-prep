import { useEffect, useState } from "react";
import { useApp } from "../state";
import { api, pagesMode } from "../api";
import { usd } from "../lib/util";

export default function Settings() {
  const { state, setSettings, toast, refresh } = useApp();
  const s = state?.settings ?? {};
  const [goal, setGoal] = useState(s.dailyGoalXp ?? "100");
  const [mix, setMix] = useState(s.mixDeveloper ?? "60");
  const [usage, setUsage] = useState<{ todayUsd: number; capUsd: number; model: string; configured: boolean; days: { date: string; usd: number; calls: number }[] } | null>(null);
  useEffect(() => {
    api.usage().then((u) => setUsage(u as typeof usage)).catch(() => undefined);
  }, []);
  if (!state) return null;

  async function save(patch: Record<string, unknown>) {
    await setSettings(patch);
    toast("Saved");
  }
  async function importFile(f: File) {
    const text = await f.text();
    try {
      await api.importData(JSON.parse(text));
      toast("Imported. Everything was replaced with the file's data.");
      await refresh();
    } catch (e) {
      toast(`Import failed: ${e instanceof Error ? e.message : String(e)}`, "warn");
    }
  }

  return (
    <div className="grid grid-2" style={{ maxWidth: 900, margin: "0 auto" }}>
      <div className="card stack">
        <h2>Study plan</h2>
        <label className="small">Daily XP goal (streak counts days you hit it)
          <div className="row"><input type="number" value={goal} onChange={(e) => setGoal(e.target.value)} style={{ maxWidth: 120 }} /><button className="btn-sm" onClick={() => void save({ dailyGoalXp: goal })}>Save</button></div>
        </label>
        <label className="small">Tracks
          <select value={s.tracks ?? "both"} onChange={(e) => void save({ tracks: e.target.value })}>
            <option value="both">Both: developer and analyst</option>
            <option value="developer">Developer only (plus core)</option>
            <option value="analyst">Analyst only (plus core)</option>
          </select>
        </label>
        <label className="small">Daily mix: {mix}% developer / {100 - Number(mix)}% analyst
          <input type="range" min={20} max={80} step={5} value={mix} onChange={(e) => setMix(e.target.value)} onMouseUp={() => void save({ mixDeveloper: mix })} onTouchEnd={() => void save({ mixDeveloper: mix })} />
        </label>
        <label className="small">Voice (mock interviews and spoken answers)
          <select value={s.voice ?? "on"} onChange={(e) => void save({ voice: e.target.value })}>
            <option value="on">On: interviewer speaks, microphone available</option>
            <option value="off">Off: text only</option>
          </select>
        </label>
        <label className="small">Timed mode default for coding problems
          <select value={s.timed ?? "off"} onChange={(e) => void save({ timed: e.target.value })}>
            <option value="off">Off</option>
            <option value="on">On (35-minute clock)</option>
          </select>
        </label>
      </div>

      <div className="card stack">
        <h2>AI coach</h2>
        {usage?.configured ? (
          <>
            <div className="small">Model <code>{usage.model}</code></div>
            <div className="small">Today {usd(usage.todayUsd)} of a {usd(usage.capUsd)} daily cap. Change the cap with <code>DAILY_COST_CAP_USD</code> in <code>.env</code>.</div>
            <div className="small muted">Last days:</div>
            <div className="stack" style={{ gap: 2 }}>
              {usage.days.slice(0, 10).map((d) => (
                <div key={d.date} className="row between tiny"><span>{d.date}</span><span>{d.calls} calls · {usd(d.usd)}</span></div>
              ))}
              {usage.days.length === 0 && <div className="tiny muted">No calls yet.</div>}
            </div>
          </>
        ) : (
          <div className="small">
            {pagesMode ? "This edition saves progress in this browser. AI tutoring and live mocks require the server edition." : <>Off. Create <code>.env</code> from <code>.env.example</code>, paste your <code>ANTHROPIC_API_KEY</code> there (never in chat), and restart <code>npm run dev</code>.</>}
          </div>
        )}
      </div>

      <div className="card stack">
        <h2>Backup</h2>
        <p className="small muted">Progress lives in <code>data/progress.sqlite</code> on the server. Export a JSON copy any time; import replaces everything.</p>
        <div className="row">
          {pagesMode ? <button onClick={api.exportLocal}>⬇ Export JSON</button> : <a className="btn" href="/api/export" download>⬇ Export JSON</a>}
          <label className="btn">⬆ Import JSON<input type="file" accept="application/json" style={{ display: "none" }} onChange={(e) => e.target.files?.[0] && void importFile(e.target.files[0])} /></label>
        </div>
      </div>

      <div className="card stack">
        <h2>Account</h2>
        <p className="small muted">A single password gates the deployed app (set <code>APP_PASSWORD_HASH</code> in <code>.env</code>, generate it with <code>npm run hash-password -- 'pw'</code>). Locally with no hash, the app is open.</p>
        <button className="btn-sm" onClick={() => api.logout().then(() => location.reload())}>Log out</button>
      </div>
    </div>
  );
}
