import { ButtonLink } from "@/components/ui/ButtonLink";
import { ConfirmTag } from "@/components/ui/ConfirmTag";
import { PhoneIcon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { business } from "@/content/business";
import { links } from "@/lib/links";
import { ItalianTag } from "@/components/ui/ItalianTag";

import styles from "./LiveMusic.module.css";
import { NextSaturday } from "./NextSaturday";

const { artist } = business.liveMusic.value;

export function LiveMusic() {
  return (
    <section id="musica" className={`on-dark ${styles.section}`} aria-labelledby="musica-title">
      <div className="gingham" aria-hidden="true" />
      <div className={`container section ${styles.grid}`}>
        <div className={styles.head}>
          <p className="kicker">
            <ItalianTag>Musica dal vivo</ItalianTag>
            Todos os sábados
          </p>
          <h2 id="musica-title" className={styles.title}>
            Música ao vivo <span>com {artist}</span>
          </h2>
        </div>
        <div className={styles.body}>
          <p className="lead">
            Sábado é noite de rodízio com música ao vivo. Uma experiência única na Nápole: esperamos por você.
          </p>
          <NextSaturday tone="dark" />
          <p className={styles.confirmLine}>
            Horário do show <ConfirmTag what="Horário da música ao vivo aos sábados" />
          </p>
          <div className={styles.actions}>
            <ButtonLink href={links.phone}>
              <PhoneIcon />
              Reservar por telefone
            </ButtonLink>
            <WhatsAppButton label="Reservar pelo WhatsApp" />
          </div>
          <p className="source-note">Fonte: arte de divulgação da casa no Instagram.</p>
        </div>
      </div>
    </section>
  );
}
