import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calendarDays, dateText, otherYear } from './dayyear.ts';

test("a day in another year names its year, this year's does not", () => {
  const now = new Date(2027, 0, 3, 12).getTime();
  const dec = new Date(2026, 11, 20, 9).getTime();
  const jan = new Date(2027, 0, 5, 9).getTime();
  assert.equal(otherYear(dec, now), true);
  assert.equal(otherYear(jan, now), false);
  const opts = { day: 'numeric', month: 'short' } as const;
  assert.equal(dateText(dec, now, opts, 'en-GB'), '20 Dec 2026');
  assert.equal(dateText(jan, now, opts, 'en-GB'), '5 Jan');
  assert.equal(dateText(jan, now, { ...opts, weekday: 'short' }, 'en-GB'), 'Tue 5 Jan');
});

test('calendarDays counts local calendar days, also over a day the clocks change', () => {
  const at = (y: number, m: number, d: number, h: number) => new Date(y, m, d, h).getTime();
  assert.equal(calendarDays(at(2026, 11, 28, 0), at(2026, 11, 28, 23)), 0);
  assert.equal(calendarDays(at(2026, 11, 28, 23), at(2026, 11, 29, 1)), 1);
  assert.equal(calendarDays(at(2026, 11, 29, 1), at(2026, 11, 28, 23)), -1);
  assert.equal(calendarDays(at(2026, 11, 31, 12), at(2027, 0, 1, 12)), 1);
  const saved = process.env.TZ;
  try {
    // The 23-hour and the 25-hour day, in Europe and in the US.
    process.env.TZ = 'Europe/Berlin';
    assert.equal(calendarDays(Date.parse('2026-03-28T23:30:00+01:00'), Date.parse('2026-03-30T00:30:00+02:00')), 2);
    assert.equal(calendarDays(Date.parse('2026-10-25T00:30:00+02:00'), Date.parse('2026-10-25T23:30:00+01:00')), 0);
    assert.equal(calendarDays(Date.parse('2026-10-25T00:30:00+02:00'), Date.parse('2026-10-26T00:10:00+01:00')), 1);
    process.env.TZ = 'America/New_York';
    assert.equal(calendarDays(Date.parse('2026-03-07T23:30:00-05:00'), Date.parse('2026-03-09T00:30:00-04:00')), 2);
    assert.equal(calendarDays(Date.parse('2026-11-01T00:30:00-04:00'), Date.parse('2026-11-01T23:30:00-05:00')), 0);
    assert.equal(calendarDays(Date.parse('2026-11-01T00:30:00-04:00'), Date.parse('2026-11-02T00:10:00-05:00')), 1);
  } finally {
    if (saved === undefined) delete process.env.TZ;
    else process.env.TZ = saved;
  }
});
