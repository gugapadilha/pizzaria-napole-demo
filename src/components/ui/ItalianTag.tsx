import type { ReactNode } from "react";

/**
 * A short Italian word shown above a section kicker, with a tiny flag.
 * Decoration only: the Portuguese kicker under it carries the meaning.
 */
export function ItalianTag({ children }: { children: ReactNode }) {
  return (
    <span className="it-tag" lang="it">
      {children}
    </span>
  );
}
