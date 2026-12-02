import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp, useIsPhone } from "../state";
import ExerciseRunner from "../components/ExerciseRunner";
import type { RunnerItem } from "../components/ExerciseRunner";
import { buildSession, progressMap } from "../lib/path";
import { exercisesFor, unitById } from "../content";

export default function Practice() {
  const [sp] = useSearchParams();
  const { state } = useApp();
  const phone = useIsPhone();
  const mode = sp.get("mode") ?? "daily";
  const unitId = sp.get("unit") ?? "";

  const { items, title } = useMemo(() => {
    if (!state) return { items: [] as RunnerItem[], title: "" };
    if (mode === "unit" && unitId) {
      const pm = progressMap(state);
      const all = exercisesFor(unitId);
      const todo = all.filter((e) => !["done", "mastered"].includes(pm.get(e.id)?.status ?? ""));
      const pool = (todo.length ? todo : all).slice(0, 15);
      return { items: pool.map((e) => ({ id: e.id, kind: "exercise" as const, unitId })), title: unitById.get(unitId)?.title ?? "Unit practice" };
    }
    if (mode === "snack") return { items: buildSession(state, { size: 6, snack: true }) as RunnerItem[], title: "5-minute snack" };
    return { items: buildSession(state, { size: phone ? 8 : 12, snack: phone }) as RunnerItem[], title: "Today's session" };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, unitId, state?.today, phone]);

  if (!state) return null;
  return <ExerciseRunner key={`${mode}-${unitId}`} items={items} title={title} />;
}
