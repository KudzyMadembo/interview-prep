import { Suspense, lazy } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import { useApp } from "./state";
import { levelFor } from "./lib/path";
import { usd } from "./lib/util";
import Login from "./pages/Login";
import Home from "./pages/Home";

// Everything beyond Home loads on first visit so the initial bundle stays small (the editor, Pyodide glue and the research page are heavy).
const Path = lazy(() => import("./pages/Path"));
const Unit = lazy(() => import("./pages/Unit"));
const Lesson = lazy(() => import("./pages/Lesson"));
const Practice = lazy(() => import("./pages/Practice"));
const Problem = lazy(() => import("./pages/Problem"));
const Problems = lazy(() => import("./pages/Problems"));
const Words = lazy(() => import("./pages/Words"));
const Review = lazy(() => import("./pages/Review"));
const Mock = lazy(() => import("./pages/Mock"));
const Resume = lazy(() => import("./pages/Resume"));
const Readiness = lazy(() => import("./pages/Readiness"));
const Why = lazy(() => import("./pages/Why"));
const Settings = lazy(() => import("./pages/Settings"));

const NAV = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/path", label: "Path", icon: "🗺️" },
  { to: "/practice?mode=daily", label: "Practice", icon: "⚡" },
  { to: "/problems", label: "Code", icon: "💻" },
  { to: "/mock", label: "Mock", icon: "🎙️" },
  { to: "/readiness", label: "Ready?", icon: "🎯" },
];

export default function App() {
  const { state, loading, error, authNeeded, toasts, refresh } = useApp();
  const loc = useLocation();

  if (authNeeded) return <Login onDone={refresh} />;
  if (loading && !state) return <div className="login"><div className="muted">Loading…</div></div>;
  if (error && !state)
    return (
      <div className="login">
        <div className="card stack">
          <h2>Cannot reach the server</h2>
          <p className="muted small">{error}</p>
          <p className="small">
            Start it with <span className="kbd">npm run dev</span> in the project folder, then reload.
          </p>
          <button onClick={() => void refresh()}>Retry</button>
        </div>
      </div>
    );

  const xp = state?.totals.xp ?? 0;
  const lvl = levelFor(xp);
  const isActive = (to: string) => (to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(to.split("?")[0]));

  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <img src={import.meta.env.BASE_URL + "icon.svg"} width={26} height={26} alt="" /> Prep
        </NavLink>
        <nav>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={isActive(n.to) ? "active" : ""}>
              {n.label}
            </NavLink>
          ))}
          <NavLink to="/resume" className={isActive("/resume") ? "active" : ""}>Resume</NavLink>
          <NavLink to="/review" className={isActive("/review") ? "active" : ""}>Review</NavLink>
          <NavLink to="/words" className={isActive("/words") ? "active" : ""}>Words</NavLink>
          <NavLink to="/why" className={isActive("/why") ? "active" : ""}>Why</NavLink>
          <NavLink to="/settings" className={isActive("/settings") ? "active" : ""}>Settings</NavLink>
        </nav>
        <div className="stats">
          <span className="pill gold" title="Streak: days in a row you hit your XP goal">🔥 {state?.streak ?? 0}</span>
          <span className="pill" title={`Level ${lvl.level}: ${lvl.into}/${lvl.need} XP to next`}>⭐ L{lvl.level}</span>
          {state?.ai.configured && (
            <span className={`pill hide-sm ${state.ai.todayUsd > state.ai.capUsd * 0.8 ? "warn" : ""}`} title="AI spend today / daily cap">
              🤖 {usd(state.ai.todayUsd)}/{usd(state.ai.capUsd)}
            </span>
          )}
        </div>
      </header>
      <main>
        <Suspense fallback={<div className="card muted">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/path" element={<Path />} />
          <Route path="/unit/:unitId" element={<Unit />} />
          <Route path="/lesson/:lessonId" element={<Lesson />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/problem/:problemId" element={<Problem />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/words" element={<Words />} />
          <Route path="/review" element={<Review />} />
          <Route path="/mock" element={<Mock />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/readiness" element={<Readiness />} />
          <Route path="/why" element={<Why />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<div className="card">Not found. <NavLink to="/">Home</NavLink></div>} />
        </Routes>
        </Suspense>
      </main>
      <nav className="bottomnav">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} className={isActive(n.to) ? "active" : ""}>
            <span>{n.icon}</span>
            {n.label}
          </NavLink>
        ))}
      </nav>
      <div className="toasts">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.kind}`}>{t.msg}</div>
        ))}
      </div>
    </div>
  );
}
