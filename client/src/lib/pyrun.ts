import type { TestCase } from "../types";

export interface TestResult {
  args: unknown[];
  expected: unknown;
  got?: unknown;
  pass: boolean;
  error?: string;
}
export interface RunResult {
  compiled: boolean;
  error?: string;
  results: TestResult[];
  stdout: string;
  timedOut?: boolean;
  ms: number;
}

let worker: Worker | null = null;
let seq = 0;
const pending = new Map<number, { resolve: (v: unknown) => void; reject: (e: Error) => void }>();
let readyPromise: Promise<void> | null = null;

function resetWorker(w: Worker, error: Error) {
  if (worker !== w) return;
  worker = null;
  readyPromise = null;
  w.terminate();
  for (const request of pending.values()) request.reject(error);
  pending.clear();
}

function spawn(): Worker {
  const w = new Worker(import.meta.env.BASE_URL + "py-worker.js");
  w.onmessage = (e: MessageEvent) => {
    const { id, result, error, ready } = e.data as { id: number; result?: unknown; error?: string; ready?: boolean };
    const p = pending.get(id);
    if (!p) return;
    pending.delete(id);
    if (error) p.reject(new Error(error));
    else p.resolve(ready ? true : result);
  };
  w.onerror = (e) => {
    resetWorker(w, new Error(e.message || "Python worker failed"));
  };
  return w;
}

function ensure(): Worker {
  if (!worker) {
    worker = spawn();
    readyPromise = null;
  }
  return worker;
}

function post<T>(msg: Record<string, unknown>, timeoutMs: number): Promise<T> {
  const w = ensure();
  const id = ++seq;
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      // Kill the runaway interpreter and settle all requests queued on it.
      pending.get(id)?.reject(new Error("TIMEOUT"));
      pending.delete(id);
      resetWorker(w, new Error("Python runner restarted after another request timed out."));
    }, timeoutMs);
    pending.set(id, {
      resolve: (v) => {
        clearTimeout(timer);
        resolve(v as T);
      },
      reject: (e) => {
        clearTimeout(timer);
        reject(e);
      },
    });
    w.postMessage({ id, ...msg });
  });
}

/** Boots Pyodide (downloads ~10 MB the first time; cached by the service worker afterwards). */
export function warmPython(): Promise<void> {
  if (!readyPromise) {
    const w = ensure();
    readyPromise = post<boolean>({ type: "ping" }, 120_000).then(() => undefined).catch((error) => {
      resetWorker(w, error);
      throw error;
    });
  }
  return readyPromise;
}

export async function runTests(
  code: string,
  functionName: string,
  tests: TestCase[],
  unordered = false,
  timeoutMs = 10_000,
): Promise<RunResult> {
  let t0 = performance.now();
  try {
    await warmPython();
    t0 = performance.now();
    const r = await post<Omit<RunResult, "ms">>({ type: "run", code, functionName, tests, unordered }, timeoutMs);
    return { ...r, ms: Math.round(performance.now() - t0) };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return {
      compiled: msg !== "TIMEOUT",
      error: msg === "TIMEOUT" ? `Timed out after ${timeoutMs / 1000}s. Infinite loop, or far too slow for the input.` : msg,
      results: [],
      stdout: "",
      timedOut: msg === "TIMEOUT",
      ms: Math.round(performance.now() - t0),
    };
  }
}

export async function execCapture(code: string, timeoutMs = 8_000): Promise<{ stdout: string; error: string | null }> {
  try {
    await warmPython();
    return await post<{ stdout: string; error: string | null }>({ type: "exec", code }, timeoutMs);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { stdout: "", error: msg === "TIMEOUT" ? "Timed out." : msg };
  }
}
