export type Rating = "again" | "hard" | "good" | "easy";

export function localDate(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function addDays(dateIso: string, days: number): string {
  const d = new Date(dateIso + "T00:00:00");
  d.setDate(d.getDate() + Math.round(days));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Simplified SM-2. Returns the new review row. */
export function schedule(
  prev: { interval_days: number; ease: number; reps: number; lapses: number } | undefined,
  rating: Rating,
  date: string,
) {
  let interval = prev?.interval_days ?? 0;
  let ease = prev?.ease ?? 2.5;
  let reps = prev?.reps ?? 0;
  let lapses = prev?.lapses ?? 0;
  if (rating === "again") {
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
    lapses += 1;
    reps = 0;
  } else {
    if (reps === 0) interval = rating === "easy" ? 4 : 1;
    else if (reps === 1) interval = rating === "easy" ? 7 : 3;
    else {
      const mult = rating === "hard" ? 1.2 : rating === "easy" ? ease * 1.3 : ease;
      interval = Math.max(interval + 1, interval * mult);
    }
    if (rating === "hard") ease = Math.max(1.3, ease - 0.15);
    if (rating === "easy") ease = ease + 0.15;
    reps += 1;
  }
  const due = interval === 0 ? date : addDays(date, interval);
  return { interval_days: interval, ease, reps, lapses, due };
}
