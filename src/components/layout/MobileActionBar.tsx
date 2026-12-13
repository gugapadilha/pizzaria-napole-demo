import { links } from "@/lib/links";
import { PhoneIcon, PinIcon, SliceIcon } from "@/components/ui/icons";

import styles from "./MobileActionBar.module.css";

/** Fixed thumb-reach actions on phones; body gets matching bottom padding. */
export function MobileActionBar() {
  return (
    <nav aria-label="Ações rápidas" className={styles.bar}>
      <a href="#rodizio" className={styles.item}>
        <SliceIcon />
        Rodízio
      </a>
      <a href={links.phone} className={`${styles.item} ${styles.primary}`}>
        <PhoneIcon />
        Ligar e pedir
      </a>
      <a href="#visite" className={styles.item}>
        <PinIcon />
        Como chegar
      </a>
    </nav>
  );
}
