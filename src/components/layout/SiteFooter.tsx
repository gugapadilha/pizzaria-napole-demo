import { business } from "@/content/business";
import { ItalianTag } from "@/components/ui/ItalianTag";
import { links } from "@/lib/links";

import styles from "./SiteFooter.module.css";
import { Wordmark } from "./Wordmark";

const { street, district, cityLine } = business.address.value;

export function SiteFooter() {
  return (
    <footer className={`${styles.footer} on-dark`}>
      <div className="tricolore" aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Wordmark size="lg" tone="light" />
          <ItalianTag>Buon appetito!</ItalianTag>
          <p>
            {street}, {district}, {cityLine}
          </p>
        </div>
        <ul className={styles.links}>
          <li>
            <a href={links.phone}>Telefone {business.phone.value.display}</a>
          </li>
          <li>
            <a href={links.maps} target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps<span className="visually-hidden"> (abre em nova aba)</span>
            </a>
          </li>
          {links.instagram && business.instagram.value ? (
            <li>
              <a href={links.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {business.instagram.value.handle}
                <span className="visually-hidden"> (abre em nova aba)</span>
              </a>
            </li>
          ) : null}
        </ul>
        <p className={styles.demo}>
          Esta é uma prévia não oficial, criada para apresentação e fora dos buscadores. Fotos de vídeos do Instagram
          da casa, usadas só nesta prévia.
        </p>
      </div>
    </footer>
  );
}
