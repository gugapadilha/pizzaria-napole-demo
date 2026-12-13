import { links } from "@/lib/links";
import { PhoneIcon } from "@/components/ui/icons";

import { MobileMenu } from "./MobileMenu";
import { navItems } from "./nav-items";
import styles from "./SiteHeader.module.css";
import { ThemeToggle } from "./ThemeToggle";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.brand} aria-label="Nápole Pizzaria, ir para o início">
          <Wordmark />
        </a>
        <nav aria-label="Seções" className={styles.nav}>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
        <a href={links.phone} className={`btn btn--primary ${styles.cta}`}>
          <PhoneIcon />
          Ligar e pedir
        </a>
        <MobileMenu />
      </div>
      <div className="tricolore" aria-hidden="true" />
    </header>
  );
}
