"use client";

import { NoteIcon } from "@/components/ui/icons";
import { business } from "@/content/business";

import { formatDayMonth, nextSaturday } from "../lib";
import { useTodayInTorres } from "../useTodayInTorres";
import styles from "./NextSaturday.module.css";

const { artist } = business.liveMusic.value;

/** Computed in the browser so a static build never shows a stale "today". */
export function NextSaturday({ tone = "light" }: { tone?: "light" | "dark" }) {
  const today = useTodayInTorres();
  if (!today) return null;

  const saturday = nextSaturday(today);
  const isToday = saturday === today;
  const text = isToday
    ? `Hoje é sábado: ${artist} ao vivo`
    : `Próximo sábado, ${formatDayMonth(saturday)}: ${artist} ao vivo`;

  return (
    <a href="#musica" className={`${styles.chip} ${tone === "dark" ? styles.dark : ""}`}>
      <span className={isToday ? styles.live : styles.dot} aria-hidden="true" />
      <NoteIcon />
      {text}
    </a>
  );
}
