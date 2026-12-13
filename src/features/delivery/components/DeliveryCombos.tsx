import { ButtonLink } from "@/components/ui/ButtonLink";
import { ConfirmTag } from "@/components/ui/ConfirmTag";
import { PhoneIcon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { business } from "@/content/business";
import { splitPrice } from "@/lib/format";
import { links } from "@/lib/links";
import { ItalianTag } from "@/components/ui/ItalianTag";

import { combos, combosSource } from "../data";
import styles from "./DeliveryCombos.module.css";

export function DeliveryCombos() {
  return (
    <section id="delivery" className={`section on-red ${styles.section}`} aria-labelledby="delivery-title">
      <div className="container">
        <header className={styles.head}>
          <p className="kicker">
            <ItalianTag>Consegna a domicilio</ItalianTag>
            Somente para delivery
          </p>
          <h2 id="delivery-title" className={styles.title}>
            Combos para pedir em casa
          </h2>
          <p className={styles.lead}>Pizza, massa, grelhado e polenta na sua mesa, sem sair do sofá.</p>
        </header>

        <ul className={styles.grid}>
          {combos.map((combo) => {
            const price = splitPrice(combo.priceBRL);
            return (
              <li key={combo.id} className={styles.card}>
                <h3>{combo.title}</h3>
                <p className={styles.includes}>{combo.includes}</p>
                <p className={styles.price}>
                  <span className={styles.currency}>R$</span>
                  {price.whole}
                  <span className={styles.cents}>,{price.cents}</span>
                </p>
              </li>
            );
          })}
        </ul>

        <div className={styles.order}>
          <div className={styles.orderCopy}>
            <h3>Como pedir</h3>
            <p>
              Ligue para {business.phone.value.display} e faça o pedido. Os combos valem só para entrega.
            </p>
            <p className={styles.confirmLine}>
              Sabores dos combos, taxa e área de entrega <ConfirmTag what="Sabores incluídos, taxa e área de entrega" />
            </p>
          </div>
          <div className={styles.actions}>
            <ButtonLink href={links.phone} variant="light">
              <PhoneIcon />
              Ligar e pedir
            </ButtonLink>
            <WhatsAppButton label="Pedir pelo WhatsApp" />
            {links.deliveryApp ? (
              <ButtonLink href={links.deliveryApp} variant="ghost">
                Pedir pelo iFood
              </ButtonLink>
            ) : (
              <span className="btn btn--ghost" aria-disabled="true" title="Loja no iFood a confirmar com a casa">
                Pedir pelo iFood
                <ConfirmTag what="Link da loja no iFood" />
              </span>
            )}
          </div>
        </div>

        <p className="source-note">Fonte: {combosSource}. Os preços podem mudar; o valor final é o informado no pedido.</p>
      </div>
    </section>
  );
}
