import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../state";
import ExerciseRunner from "../components/ExerciseRunner";
import type { RunnerItem } from "../components/ExerciseRunner";
import { flashcardsFor, flashcards } from "../content";
import { pathStatus } from "../lib/path";

export default function Review() {
  const [sp] = useSearchParams();
  const { state } = useApp();
  const unitId = sp.get("unit");

  const items = useMemo<RunnerItem[]>(() => {
    if (!state) return [];
    if (unitId) return flashcardsFor(unitId).slice(0, 25).map((f) => ({ id: f.id, kind: "flashcard" as const, unitId }));
    const due = state.reviews.filter((r) => r.due <= state.today).sort((a, b) => a.due.localeCompare(b.due));
    const out: RunnerItem[] = due.slice(0, 20).map((r) => ({ id: r.item_id, kind: (r.kind === "flashcard" ? "flashcard" : "exercise") as RunnerItem["kind"], unitId: r.unit_id, reason: "review" as const }));
    // Top up with unseen flashcards from unlocked units
    if (out.length < 15) {
      const seen = new Set([...state.reviews.map((r) => r.item_id), ...out.map((o) => o.id)]);
      const unlocked = new Set(pathStatus(state).filter((s) => s.unlocked).map((s) => s.unit.id));
      for (const f of flashcards) {
        if (out.length >= 15) break;
        if (unlocked.has(f.unitId) && !seen.has(f.id)) out.push({ id: f.id, kind: "flashcard", unitId: f.unitId, reason: "new" });
      }
    }
    return out.filter((o) => o.kind === "flashcard" || o.kind === "exercise");
  }, [state, unitId]);

  if (!state) return null;
  return <ExerciseRunner key={unitId ?? "due"} items={items} title={unitId ? "Flashcards" : "Spaced review"} />;
}
