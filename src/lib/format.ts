// Pure helpers, kept free of imports so tests can run them with plain Node.

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** 119.9 -> "R$ 119,90" (non-breaking space as Intl prints it). */
export function formatBRL(value: number): string {
  return brl.format(value);
}

/** 119.9 -> { whole: "119", cents: "90" } for poster-style prices. */
export function splitPrice(value: number): { whole: string; cents: string } {
  const [whole = "0", cents = "00"] = value.toFixed(2).split(".");
  return { whole, cents };
}
