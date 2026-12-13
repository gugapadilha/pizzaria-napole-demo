import styles from "./DemoBanner.module.css";

export function DemoBanner() {
  return (
    <p className={styles.banner}>
      <strong>Prévia não oficial</strong> feita para apresentar à Nápole Pizzaria de Torres. Itens marcados{" "}
      <span className={styles.sample}>a confirmar</span> ainda serão conferidos com a casa.
    </p>
  );
}
