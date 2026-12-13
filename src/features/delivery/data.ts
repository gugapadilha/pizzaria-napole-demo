/**
 * Ofertas "somente para delivery", transcritas das artes do Instagram da casa
 * (enviadas pelo Guga em 13/12/2026). Sabores incluídos, tamanho da pizza
 * grande e validade das ofertas: a confirmar com a casa.
 */
export interface Combo {
  id: string;
  title: string;
  includes: string;
  priceBRL: number;
}

export const combosSource = "Artes \"Somente para delivery\" do Instagram da casa, enviadas em 13/12/2026";

export const combos: readonly Combo[] = [
  { id: "pizza-grande", title: "Pizza grande", includes: "Uma pizza grande", priceBRL: 79.9 },
  {
    id: "pizza-grelhado",
    title: "Combo de pizza",
    includes: "Pizza + grelhado + batata (ou polenta)",
    priceBRL: 109.9,
  },
  {
    id: "duas-pizzas",
    title: "Combo de pizza",
    includes: "2 pizzas grandes + Coca-Cola 2 L",
    priceBRL: 129.9,
  },
  {
    id: "duas-massas",
    title: "Combo de 2 massas",
    includes: "2 massas + polenta + grelhados",
    priceBRL: 109.9,
  },
];
