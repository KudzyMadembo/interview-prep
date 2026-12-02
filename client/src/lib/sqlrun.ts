import initSqlJs from "sql.js";
import type { SqlJsStatic } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";

let sqlPromise: Promise<SqlJsStatic> | null = null;
function sql(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    sqlPromise = initSqlJs({ locateFile: () => wasmUrl }).catch((error) => {
      sqlPromise = null;
      throw error;
    });
  }
  return sqlPromise;
}

export interface SqlResult {
  columns: string[];
  rows: unknown[][];
  error?: string;
  pass?: boolean;
}

function rowKey(row: unknown[]): string {
  return JSON.stringify(row.map((value) =>
    typeof value === "number" && !Number.isInteger(value) ? Number(value.toFixed(4)) : value,
  ));
}

/** Runs the schema then the user's query in a fresh in-memory database. */
export async function runSql(schema: string, query: string, expected?: unknown[][], orderMatters = false): Promise<SqlResult> {
  try {
    const SQL = await sql();
    const db = new SQL.Database();
    try {
      db.exec(schema);
      let columns: string[] = [];
      const rows: unknown[][] = [];
      for (const statement of db.iterateStatements(query)) {
        const names = statement.getColumnNames();
        const capture = !columns.length && names.length > 0;
        if (capture) columns = names;
        while (statement.step()) {
          if (capture) rows.push(statement.get());
        }
      }

      let pass: boolean | undefined;
      if (expected) {
        const got = rows.map(rowKey);
        const want = expected.map(rowKey);
        if (!orderMatters) {
          got.sort();
          want.sort();
        }
        pass = columns.length > 0 && got.length === want.length && got.every((row, i) => row === want[i]);
      }
      return { columns, rows, pass };
    } finally {
      db.close();
    }
  } catch (e) {
    return { columns: [], rows: [], error: e instanceof Error ? e.message : String(e), pass: false };
  }
}
