import { useState } from "react";
import { api } from "../api";

export default function Login({ onDone }: { onDone: () => void }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      await api.login(pw);
      onDone();
    } catch {
      setErr("Wrong password.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="login">
      <form className="card stack" onSubmit={go}>
        <div className="row"><img src={import.meta.env.BASE_URL + "icon.svg"} width={32} alt="" /><h1 style={{ margin: 0 }}>Interview Prep</h1></div>
        <p className="muted small">This app is private. Enter the password you set in the server .env file.</p>
        <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password" autoFocus />
        {err && <div className="small" style={{ color: "var(--danger)" }}>{err}</div>}
        <button className="btn-primary" disabled={busy || !pw}>Enter</button>
      </form>
    </div>
  );
}
