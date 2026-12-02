/* Pyodide runner in a Web Worker so infinite loops can be killed with terminate().
   Messages in:  { id, type: "run", code, functionName, tests, unordered, timeoutMs }
                 { id, type: "exec", code }   // just run, capture stdout
   Messages out: { id, ready }, { id, result }, { id, error } */
/* global importScripts, loadPyodide */
importScripts("https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.js");

let pyodideReady = loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.28.3/full/" }).then(async (py) => {
  await py.runPythonAsync(`
import json, sys, io, traceback, math, collections, heapq, bisect, itertools, functools, re, string, statistics
from typing import *

def _normalise(v, unordered):
    if not unordered:
        return v
    if isinstance(v, list):
        if all(isinstance(x, list) for x in v):
            return sorted([sorted(x, key=lambda y: json.dumps(y, sort_keys=True)) for x in v], key=lambda y: json.dumps(y, sort_keys=True))
        return sorted(v, key=lambda y: json.dumps(y, sort_keys=True))
    return v

def _jsonable(v):
    if isinstance(v, tuple):
        return [_jsonable(x) for x in v]
    if isinstance(v, (list,)):
        return [_jsonable(x) for x in v]
    if isinstance(v, dict):
        return {str(k): _jsonable(x) for k, x in v.items()}
    if isinstance(v, set):
        return sorted(_jsonable(x) for x in v)
    if isinstance(v, float) and (math.isnan(v) or math.isinf(v)):
        return str(v)
    return v

def _run_tests(code, fname, tests_json, unordered):
    tests = json.loads(tests_json)
    out = {"compiled": True, "results": [], "stdout": ""}
    buf = io.StringIO()
    old = sys.stdout
    sys.stdout = buf
    ns = {}
    try:
        exec(code, ns)
    except Exception:
        sys.stdout = old
        out["compiled"] = False
        out["error"] = traceback.format_exc(limit=3)
        return json.dumps(out)
    fn = ns.get(fname)
    if fn is None:
        sys.stdout = old
        out["compiled"] = False
        out["error"] = f"Define a function named {fname}."
        return json.dumps(out)
    for t in tests:
        r = {"args": t.get("args", []), "expected": t.get("expected")}
        try:
            got = fn(*[json.loads(json.dumps(a)) for a in t.get("args", [])])
            got = _jsonable(got)
            r["got"] = got
            r["pass"] = _normalise(got, unordered) == _normalise(t.get("expected"), unordered)
        except Exception as e:
            r["got"] = None
            r["pass"] = False
            r["error"] = "".join(traceback.format_exception_only(type(e), e)).strip()
        out["results"].append(r)
    sys.stdout = old
    out["stdout"] = buf.getvalue()[-4000:]
    return json.dumps(out)

def _exec_capture(code):
    buf = io.StringIO()
    old = sys.stdout
    sys.stdout = buf
    err = None
    try:
        exec(code, {})
    except Exception:
        err = traceback.format_exc(limit=3)
    sys.stdout = old
    return json.dumps({"stdout": buf.getvalue()[-8000:], "error": err})
`);
  return py;
});

self.onmessage = async (e) => {
  const msg = e.data;
  try {
    const py = await pyodideReady;
    if (msg.type === "ping") {
      self.postMessage({ id: msg.id, ready: true });
      return;
    }
    if (msg.type === "run") {
      const fn = py.globals.get("_run_tests");
      const res = fn(msg.code, msg.functionName, JSON.stringify(msg.tests), Boolean(msg.unordered));
      fn.destroy();
      self.postMessage({ id: msg.id, result: JSON.parse(res) });
      return;
    }
    if (msg.type === "exec") {
      const fn = py.globals.get("_exec_capture");
      const res = fn(msg.code);
      fn.destroy();
      self.postMessage({ id: msg.id, result: JSON.parse(res) });
      return;
    }
  } catch (err) {
    self.postMessage({ id: msg.id, error: String(err && err.message ? err.message : err) });
  }
};
