// "A day in another year names its year" (#4467, #4984, #5130): one rule for every date a person reads, so "5 Jan" seen
// on 3 Jan 2027 never reads as two days ago, and a yearly job's next run never reads as a past day. No dependencies, so
// the server's copy of the reminder texts (when.ts) can use it too. Tested in dayyear.test.ts.

/** Whether `at` falls in another calendar year than `now` (local time). */
export const otherYear = (at: number, now: number): boolean => new Date(at).getFullYear() !== new Date(now).getFullYear();

/** Local calendar days from `from` to `to`: 0 the same day, 1 the next, -1 the day before (rounded, so a day the clocks
 *  change, 23 or 25 hours long, counts as one). The one day count of the web (to-do due days, the session pick's
 *  groups, the date field's Today/Tomorrow). */
export function calendarDays(from: number, to: number): number {
  const midnight = (ms: number) => new Date(ms).setHours(0, 0, 0, 0);
  return Math.round((midnight(to) - midnight(from)) / 86_400_000);
}

/** `at` written with `opts`, and with its year when that is not `now`'s ("Fri, 17 Dec 2027"; "Fri, 17 Dec" this year). */
export function dateText(at: number, now: number, opts: Intl.DateTimeFormatOptions, locale?: string | string[]): string {
  return new Intl.DateTimeFormat(locale, otherYear(at, now) ? { ...opts, year: 'numeric' } : opts).format(at);
}
