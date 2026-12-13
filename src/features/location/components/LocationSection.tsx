import { ButtonLink } from "@/components/ui/ButtonLink";
import { ConfirmTag } from "@/components/ui/ConfirmTag";
import { PinIcon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { business, mapEmbedUrl } from "@/content/business";
import { links } from "@/lib/links";
import { ItalianTag } from "@/components/ui/ItalianTag";

import styles from "./Location.module.css";
import { MapFacade } from "./MapFacade";

const { street, district, cityLine, postalCode } = business.address.value;

export function LocationSection() {
  return (
    <section id="visite" className="section" aria-labelledby="visite-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.info}>
          <p className="kicker">
            <ItalianTag>Vieni a trovarci</ItalianTag>
            Visite a casa
          </p>
          <h2 id="visite-title" className={styles.title}>
            Como chegar
          </h2>

          <address className={styles.address}>
            {street} <ConfirmTag what="Número do endereço (163 ou 165)" label="número a confirmar" />
            <br />
            {district}, {cityLine}
            <br />
            CEP {postalCode}
          </address>

          <dl className={styles.details}>
            <div>
              <dt>Telefone</dt>
              <dd>
                <a href={links.phone} className={styles.inlineLink}>
                  {business.phone.value.display}
                </a>
              </dd>
            </div>
            <div>
              <dt>Horário</dt>
              <dd>
                <ConfirmTag what="Dias e horário de funcionamento" />
              </dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Pelo telefone</dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                {links.instagram && business.instagram.value ? (
                  <a href={links.instagram} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
                    {business.instagram.value.handle}
                    <span className="visually-hidden"> (abre em nova aba)</span>
                  </a>
                ) : (
                  <ConfirmTag what="Perfil oficial no Instagram" />
                )}
              </dd>
            </div>
          </dl>

          <div className={styles.actions}>
            <ButtonLink href={links.maps}>
              <PinIcon />
              Abrir no Google Maps
            </ButtonLink>
            <ButtonLink href={links.waze} variant="ghost">
              Ir com o Waze
            </ButtonLink>
            <WhatsAppButton label="WhatsApp" />
          </div>
        </div>

        <div className={styles.mapWrap}>
          <MapFacade embedUrl={mapEmbedUrl} title="Mapa com a localização da Nápole Pizzaria em Torres" />
        </div>
      </div>
    </section>
  );
}
