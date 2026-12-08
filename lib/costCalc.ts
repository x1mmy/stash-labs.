const clean = (n: number, max: number) => (Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : 0);

/** Rough yearly cost of admin hours. Weeks are clamped to 0–52; bad input counts as 0. */
export function annualAdminCost(hoursPerWeek: number, hourlyRate: number, weeks: number) {
  const hours = clean(hoursPerWeek, 168) * clean(weeks, 52);
  return { dollars: Math.round(hours * clean(hourlyRate, Infinity)), hours: Math.round(hours) };
}
