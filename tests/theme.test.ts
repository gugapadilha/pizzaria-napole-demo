import assert from "node:assert/strict";
import { test } from "node:test";
import vm from "node:vm";

import { THEME_STORAGE_KEY, isTheme, resolveTheme, themeInitScript } from "../src/lib/theme.ts";

test("a saved choice wins over the system setting", () => {
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
});

test("with no valid saved choice, follow the system", () => {
  assert.equal(resolveTheme(null, true), "dark");
  assert.equal(resolveTheme("purple", false), "light");
  assert.equal(isTheme("purple"), false);
});

function runInitScript(saved: string | null, prefersDark: boolean, storageThrows = false) {
  const dataset: Record<string, string> = {};
  const context = {
    localStorage: {
      getItem(key: string) {
        if (storageThrows) throw new Error("blocked");
        return key === THEME_STORAGE_KEY ? saved : null;
      },
    },
    window: { matchMedia: () => ({ matches: prefersDark }) },
    document: { documentElement: { dataset } },
  };
  vm.runInNewContext(themeInitScript, context);
  return dataset.theme;
}

test("the inline head script sets data-theme before paint", () => {
  assert.equal(runInitScript("dark", false), "dark");
  assert.equal(runInitScript(null, true), "dark");
  assert.equal(runInitScript(null, false), "light");
  assert.equal(runInitScript(null, true, true), "light");
});
