import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Photo";
import { business } from "@/content/business";
import { photos } from "@/content/photos";
import { NextSaturday } from "@/features/music/components/NextSaturday";
import { formatBRL } from "@/lib/format";
import { links } from "@/lib/links";
import { ItalianTag } from "@/components/ui/ItalianTag";

import styles from "./Hero.module.css";

const { flavorCount } = business.rodizioItems.value;
const fromPrice = formatBRL(business.rodizioPrices.value.withSoftDrinks);

export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.media}>
          <div className={styles.mainPhoto}>
            <Photo photo={photos.queijo} sizes="(min-width: 900px) 44vw, 100vw" priority position="50% 40%" />
          </div>
          <div className={styles.insetPhoto}>
            <Photo photo={photos.chocolate} sizes="(min-width: 900px) 22vw, 45vw" />
          </div>
        </div>

        <div className={styles.copy}>
          <p className="kicker">
            <ItalianTag>Benvenuti</ItalianTag>
            No Centro de Torres
          </p>
          <h1 id="hero-title" className={styles.title}>
            Rodízio de pizza com <em>+{flavorCount} sabores</em>
          </h1>
          <p className={styles.lead}>
            Pizzas salgadas e doces, massas, lasanhas, polenta frita, batata e grelhados, tudo no mesmo rodízio.
          </p>
          <p className={styles.price}>
            <span>a partir de</span>
            <strong>{fromPrice}</strong>
            <span>por pessoa</span>
          </p>
          <div className={styles.actions}>
            <ButtonLink href="#rodizio">Ver o rodízio</ButtonLink>
            <ButtonLink href={links.phone} variant="ghost">
              <PhoneIcon />
              {business.phone.value.display}
            </ButtonLink>
          </div>
          <NextSaturday />
        </div>
      </div>
      <div className="gingham" aria-hidden="true" />
    </section>
  );
}
