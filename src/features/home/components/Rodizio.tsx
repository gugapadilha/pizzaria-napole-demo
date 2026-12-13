import { Photo } from "@/components/ui/Photo";
import { business } from "@/content/business";
import { photos, type Photo as PhotoData } from "@/content/photos";
import { splitPrice } from "@/lib/format";
import { ItalianTag } from "@/components/ui/ItalianTag";

import styles from "./Rodizio.module.css";

interface Tile {
  key: string;
  title: string;
  caption: string;
  photo: PhotoData;
  sizes: string;
  position?: string;
}

const tiles: readonly Tile[] = [
  {
    key: "salgadas",
    title: "Salgadas",
    caption: "Das clássicas, como calabresa e queijo, às especiais.",
    photo: photos.calabresa,
    sizes: "(min-width: 900px) 34vw, 100vw",
    position: "50% 45%",
  },
  {
    key: "canela",
    title: "Doces",
    caption: "Tem pizza de canela para fechar a noite.",
    photo: photos.canela,
    sizes: "(min-width: 900px) 25vw, 50vw",
    position: "50% 70%",
  },
  {
    key: "confeitos",
    title: "Com frutas",
    caption: "Morango, uva e confeitos coloridos.",
    photo: photos.confeitos,
    sizes: "(min-width: 900px) 40vw, 50vw",
  },
];

const { withDraftBeer, withSoftDrinks } = business.rodizioPrices.value;
const { flavorCount, extras } = business.rodizioItems.value;

const plans = [
  { key: "chopp", label: "Com chopp liberado", price: splitPrice(withDraftBeer), highlight: true },
  { key: "refri", label: "Com refrigerante, suco e água", price: splitPrice(withSoftDrinks), highlight: false },
] as const;

export function Rodizio() {
  return (
    <section id="rodizio" className="section" aria-labelledby="rodizio-title">
      <div className="container">
        <header className={styles.head}>
          <div>
            <p className="kicker">
              <ItalianTag>Pizza a volontà</ItalianTag>
              O carro-chefe da casa
            </p>
            <h2 id="rodizio-title" className={styles.title}>
              Rodízio de pizza
            </h2>
            <p className="lead">
              Mais de {flavorCount} sabores de pizzas salgadas e doces, além de {extras.slice(0, -1).join(", ")} e{" "}
              {extras.at(-1)} que completam a experiência.
            </p>
          </div>

          <ul className={styles.plans} aria-label="Valores do rodízio por pessoa">
            {plans.map((plan) => (
              <li key={plan.key} className={`${styles.plan} ${plan.highlight ? styles.planHighlight : ""}`}>
                <span className={styles.planLabel}>{plan.label}</span>
                <span className={styles.planPrice}>
                  <span className={styles.currency}>R$</span>
                  {plan.price.whole}
                  <span className={styles.cents}>,{plan.price.cents}</span>
                </span>
                <span className="visually-hidden">por pessoa</span>
              </li>
            ))}
            <li className={styles.planNote}>
              <p className="source-note">Valores por pessoa, das artes de divulgação da casa.</p>
            </li>
          </ul>
        </header>

        <ul className={styles.grid}>
          {tiles.map((tile) => (
            <li key={tile.key} className={`${styles.tile} ${styles[tile.key] ?? ""}`}>
              <Photo photo={tile.photo} sizes={tile.sizes} position={tile.position} />
              <div className={styles.caption}>
                <h3>{tile.title}</h3>
                <p>{tile.caption}</p>
              </div>
            </li>
          ))}
          <li className={`${styles.tile} ${styles.extras}`}>
            <ItalianTag>Non solo pizza</ItalianTag>
            <h3>Além das pizzas</h3>
            <ul>
              {extras.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
}
