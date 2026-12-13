export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "napole-theme";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

/** Saved choice wins; otherwise follow the system setting. */
export function resolveTheme(saved: unknown, systemPrefersDark: boolean): Theme {
  if (isTheme(saved)) return saved;
  return systemPrefersDark ? "dark" : "light";
}

/**
 * Runs in <head> before the page paints, so there is no flash of the wrong
 * theme. Kept tiny and self-contained (no imports reach the browser here).
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var t=s==="dark"||s==="light"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;
