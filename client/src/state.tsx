import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { api, ApiError } from "./api";
import type { AttemptInput, ServerState } from "./types";

interface Ctx {
  state: ServerState | null;
  loading: boolean;
  error: string | null;
  authNeeded: boolean;
  refresh: () => Promise<void>;
  attempt: (a: AttemptInput) => Promise<{ xp: number; status: string }>;
  lessonDone: (lessonId: string, unitId: string) => Promise<number>;
  setSettings: (patch: Record<string, unknown>) => Promise<void>;
  toast: (msg: string, kind?: "ok" | "warn" | "xp") => void;
  toasts: { id: number; msg: string; kind: "ok" | "warn" | "xp" }[];
  setting: (key: string, fallback?: string) => string;
}

const StateCtx = createContext<Ctx | null>(null);

export function StateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ServerState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authNeeded, setAuthNeeded] = useState(false);
  const [toasts, setToasts] = useState<Ctx["toasts"]>([]);
  const toastSeq = useRef(0);

  const toast = useCallback((msg: string, kind: "ok" | "warn" | "xp" = "ok") => {
    const id = ++toastSeq.current;
    setToasts((t) => [...t, { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), kind === "warn" ? 5000 : 2600);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const s = await api.state();
      setState(s);
      setAuthNeeded(false);
      setError(null);
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) setAuthNeeded(true);
      else setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Study-time heartbeat: one minute of credit per visible minute.
  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState === "visible" && state && !authNeeded) void api.time(1).catch(() => undefined);
    }, 60_000);
    return () => clearInterval(t);
  }, [state, authNeeded]);

  const attempt = useCallback(
    async (a: AttemptInput) => {
      const r = await api.attempt(a);
      if (r.xp > 0) toast(`+${r.xp} XP`, "xp");
      void refresh();
      return { xp: r.xp, status: r.status };
    },
    [refresh, toast],
  );

  const lessonDone = useCallback(
    async (lessonId: string, unitId: string) => {
      const r = await api.lessonDone(lessonId, unitId);
      if (r.xp > 0) toast(`Lesson done, +${r.xp} XP`, "xp");
      void refresh();
      return r.xp;
    },
    [refresh, toast],
  );

  const setSettings = useCallback(
    async (patch: Record<string, unknown>) => {
      const r = await api.settings(patch);
      setState((s) => (s ? { ...s, settings: r.settings } : s));
    },
    [],
  );

  const setting = useCallback((key: string, fallback = "") => state?.settings[key] ?? fallback, [state]);

  const value = useMemo<Ctx>(
    () => ({ state, loading, error, authNeeded, refresh, attempt, lessonDone, setSettings, toast, toasts, setting }),
    [state, loading, error, authNeeded, refresh, attempt, lessonDone, setSettings, toast, toasts, setting],
  );
  return <StateCtx.Provider value={value}>{children}</StateCtx.Provider>;
}

export function useApp(): Ctx {
  const c = useContext(StateCtx);
  if (!c) throw new Error("useApp outside provider");
  return c;
}

/** Is this a phone-sized screen? Drives snack mode defaults. */
export function useIsPhone(): boolean {
  const [phone, setPhone] = useState(() => window.matchMedia("(max-width: 640px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const h = () => setPhone(mq.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  return phone;
}
