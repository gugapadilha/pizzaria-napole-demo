import assert from "node:assert/strict";
import { test } from "node:test";

import { formatDayMonth, nextSaturday, todayInTorres, weekdayOf } from "../src/features/music/lib.ts";

test("todayInTorres uses the São Paulo time zone", () => {
  // 02:30 UTC on Dec 13 is still Dec 12 in Torres (UTC-3).
  assert.equal(todayInTorres(new Date("2026-12-13T02:30:00Z")), "2026-12-12");
});

test("weekdayOf reads the calendar date", () => {
  assert.equal(weekdayOf("2026-12-12"), 6); // Saturday
  assert.equal(weekdayOf("2026-12-13"), 0); // Sunday
});

test("nextSaturday keeps a Saturday and rolls other days forward", () => {
  assert.equal(nextSaturday("2026-12-12"), "2026-12-12");
  assert.equal(nextSaturday("2026-12-13"), "2026-12-19");
  assert.equal(nextSaturday("2026-12-18"), "2026-12-19");
  assert.equal(nextSaturday("2026-12-27"), "2027-01-02");
});

test("formatDayMonth", () => {
  assert.equal(formatDayMonth("2027-01-02"), "02/01");
});
