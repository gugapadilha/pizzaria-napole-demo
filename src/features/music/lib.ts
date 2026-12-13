// Pure helpers, kept free of imports so tests can run them with plain Node.

const SATURDAY = 6;

/** Today's date in Torres (America/Sao_Paulo) as YYYY-MM-DD. */
export function todayInTorres(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(now);
}

/** Weekday (0 = Sunday) of a calendar date, independent of the runtime's time zone. */
export function weekdayOf(isoDate: string): number {
  return new Date(`${isoDate}T12:00:00Z`).getUTCDay();
}

/** The given date if it is a Saturday, otherwise the next Saturday (YYYY-MM-DD). */
export function nextSaturday(todayIso: string): string {
  const date = new Date(`${todayIso}T12:00:00Z`);
  const daysAhead = (SATURDAY - date.getUTCDay() + 7) % 7;
  date.setUTCDate(date.getUTCDate() + daysAhead);
  return date.toISOString().slice(0, 10);
}

/** "2026-12-19" -> "19/12" */
export function formatDayMonth(isoDate: string): string {
  const [, month, day] = isoDate.split("-");
  return month && day ? `${day}/${month}` : isoDate;
}
