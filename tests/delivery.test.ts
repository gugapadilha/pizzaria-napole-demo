import assert from "node:assert/strict";
import { test } from "node:test";

import { combos } from "../src/features/delivery/data.ts";
import { formatBRL, splitPrice } from "../src/lib/format.ts";

test("formatBRL prints Brazilian currency", () => {
  assert.equal(formatBRL(79.9).replace(/\s/g, " "), "R$ 79,90");
});

test("splitPrice keeps two-digit cents", () => {
  assert.deepEqual(splitPrice(119.9), { whole: "119", cents: "90" });
  assert.deepEqual(splitPrice(80), { whole: "80", cents: "00" });
});

test("combos have unique ids and the prices from the arts", () => {
  assert.equal(new Set(combos.map((combo) => combo.id)).size, combos.length);
  assert.deepEqual(
    combos.map((combo) => combo.priceBRL),
    [79.9, 109.9, 129.9, 109.9],
  );
});
