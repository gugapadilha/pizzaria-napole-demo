"use client";

import { useSyncExternalStore } from "react";

import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { THEME_STORAGE_KEY, isTheme, resolveTheme, type Theme } from "@/lib/theme";

import styles from "./ThemeToggle.module.css";

function readSaved(): string | null {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

function getSnapshot(): Theme {
  const current = document.documentElement.dataset.theme;
  return isTheme(current) ? current : resolveTheme(readSaved(), false);
}

function getServerSnapshot(): Theme | null {
  return null;
}

/** Re-render when data-theme changes; follow the system until the visitor picks. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = (event: MediaQueryListEvent) => {
    if (isTheme(readSaved())) return;
    apply(event.matches ? "dark" : "light");
  };
  media.addEventListener("change", onSystemChange);

  return () => {
    observer.disconnect();
    media.removeEventListener("change", onSystemChange);
  };
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  // null on the server: the inline script in <head> sets the real theme.
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    apply(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private mode or storage off: the choice lasts until the page closes.
    }
  };

  const label =
    theme === null ? "Alternar modo escuro" : theme === "dark" ? "Usar modo claro" : "Usar modo escuro";

  return (
    <button
      type="button"
      className={`${styles.toggle} ${className}`}
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      {/* Both icons render; CSS shows the one for the current theme. */}
      <MoonIcon className={styles.moon} />
      <SunIcon className={styles.sun} />
    </button>
  );
}
