import initSqlJs from "sql.js";
import type { SqlJsStatic } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";

let sqlPromise: Promise<SqlJsStatic> | null = null;
function sql(): Promise<SqlJsStatic> {
  if (!sqlPromise) sqlPromise = initSqlJs({ locateFile: () => wasmUrl });
  return sqlPromise;
}

export interface SqlResult {
  columns: string[];
  rows: unknown[][];
  error?: string;
  pass?: boolean;
}

function norm(v: unknown): string {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "number") return Number.isInteger(v) ? String(v) : v.toFixed(4).replace(/\.?0+$/, "");
  return String(v);
}
function rowKey(r: unknown[]): string {
  return r.map(norm).join("\u0001");
}

/** Runs the schema then the user's query in a fresh in-memory database. */
export async function runSql(schema: string, query: string, expected?: unknown[][], orderMatters = false): Promise<SqlResult> {
  const SQL = await sql();
  const db = new SQL.Database();
  try {
    db.exec(schema);
    const res = db.exec(query);
    const first = res[0];
    const columns = first?.columns ?? [];
    const rows = (first?.values ?? []) as unknown[][];
    let pass: boolean | undefined;
    if (expected) {
      const got = rows.map(rowKey);
      const want = expected.map(rowKey);
      if (orderMatters) pass = got.length === want.length && got.every((g, i) => g === want[i]);
      else pass = got.length === want.length && [...got].sort().join("\n") === [...want].sort().join("\n");
    }
    return { columns, rows, pass };
  } catch (e) {
    return { columns: [], rows: [], error: e instanceof Error ? e.message : String(e), pass: false };
  } finally {
    db.close();
  }
}
