import { useApp } from "../state";
import Ring from "../components/Ring";
import { analystReadiness, developerReadiness } from "../lib/path";
import type { Readiness as R } from "../lib/path";

function Gauge({ title, r, color }: { title: string; r: R; color: string }) {
  return (
    <div className="card">
      <div className="gauge">
        <Ring value={r.score / 100} label={`${r.score}`} color={color} size={110} />
        <div>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <div className={`verdict ${r.verdict === "not ready" ? "not" : r.verdict}`} style={{ fontSize: "1.3rem" }}>{r.verdict}</div>
          <div className="muted small">Ready needs 80+ and every hard gate.</div>
        </div>
      </div>
      <hr />
      <h3>Hard gates</h3>
      <div className="stack" style={{ gap: 6 }}>
        {r.gates.map((g) => (
          <div key={g.label} className="row between small">
            <span>{g.met ? "✅" : "⬜"} {g.label}</span>
            <span className="muted">{g.detail}</span>
          </div>
        ))}
      </div>
      <hr />
      <h3>Score breakdown</h3>
      <div className="stack" style={{ gap: 8 }}>
        {r.parts.map((p) => (
          <div key={p.label}>
            <div className="row between small"><span>{p.label}</span><span className="muted">{Math.round(p.value * p.weight)}/{p.weight}</span></div>
            <div className="bar"><i style={{ width: `${p.value * 100}%`, background: color }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Readiness() {
  const { state } = useApp();
  if (!state) return null;
  return (
    <div className="stack" style={{ gap: 16 }}>
      <div>
        <h1>Are you ready?</h1>
        <p className="muted small">Two gauges, two verdicts. Plain and honest: not ready, close, or ready. Mocks and solved problems move these the most.</p>
      </div>
      <div className="grid grid-2">
        <Gauge title="Software developer (SDE I / L3)" r={developerReadiness(state)} color="var(--accent)" />
        <Gauge title="Data analyst" r={analystReadiness(state)} color="var(--purple)" />
      </div>
    </div>
  );
}
