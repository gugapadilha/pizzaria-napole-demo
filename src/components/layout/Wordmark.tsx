import styles from "./Wordmark.module.css";

/**
 * Typographic stand-in until the owner sends a vector logo. The house uses two
 * marks (the "Nápole pizzaria" wordmark and a round "N" emblem); this follows the
 * wordmark.
 */
export function Wordmark({ size = "md", tone = "red" }: { size?: "md" | "lg"; tone?: "red" | "light" }) {
  const classes = [styles.wordmark, size === "lg" ? styles.large : "", tone === "light" ? styles.light : ""];
  return (
    <span className={classes.filter(Boolean).join(" ")}>
      <span className={styles.main}>Nápole</span>
      <span className={styles.sub}>pizzaria</span>
    </span>
  );
}
