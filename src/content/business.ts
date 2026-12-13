import type { Fact } from "./types";

const CHECKED_ON = "2026-12-13";
const HOUSE_ARTS = "Artes de divulgação do Instagram da casa, enviadas pelo Guga em 13/12/2026";
const PUBLIC_LISTINGS = "Viva Torres (Prefeitura de Torres), Tripadvisor, Apontador e cardapio.menu";

export const business = {
  name: "Nápole",
  tagline: "pizzaria",
  city: "Torres",
  state: "RS",
  /** Prefeitura and Apontador say 163, Tripadvisor and cardapio.menu say 165. */
  address: {
    value: {
      street: "Av. Benjamin Constant, 163",
      district: "Centro",
      cityLine: "Torres / RS",
      postalCode: "95560-000",
    },
    status: "toConfirm",
    source: "Viva Torres e Apontador dizem 163; Tripadvisor e cardapio.menu dizem 165",
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  /** Landline listed the same way by four public sources. */
  phone: {
    value: { display: "(51) 3664-2657", tel: "+555136642657" },
    status: "confirmed",
    source: PUBLIC_LISTINGS,
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  /** No public source lists a WhatsApp number. Set `value` (digits with 55) once the owner confirms. */
  whatsapp: {
    value: null as string | null,
    status: "toConfirm",
    source: "Nenhuma fonte pública encontrada",
    checkedOn: CHECKED_ON,
  } satisfies Fact<string | null>,
  /** Sources disagree: 18h30–23h45 daily, 18h30–0h closed Tuesday, 18h–22h, 19h–0h. */
  hours: {
    value: null as string | null,
    status: "toConfirm",
    source: "Viva Torres, Tripadvisor, Apontador e cardapio.menu divergem",
    checkedOn: CHECKED_ON,
  } satisfies Fact<string | null>,
  /** Handle not found in any public listing. */
  instagram: {
    value: null as { handle: string; url: string } | null,
    status: "toConfirm",
    source: "Perfil não encontrado em fontes públicas",
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  /** A February 2026 Tripadvisor review mentions ordering through iFood; no store link found. */
  deliveryAppUrl: {
    value: null as string | null,
    status: "toConfirm",
    source: "Avaliação no Tripadvisor (fev. 2026) cita pedido pelo iFood",
    checkedOn: CHECKED_ON,
  } satisfies Fact<string | null>,
  rodizioPrices: {
    value: { withDraftBeer: 119.9, withSoftDrinks: 109.9 },
    status: "confirmed",
    source: HOUSE_ARTS,
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  rodizioItems: {
    value: {
      flavorCount: 60,
      extras: ["massas", "lasanhas", "polenta frita", "batata", "grelhados"],
    },
    status: "confirmed",
    source: HOUSE_ARTS,
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  liveMusic: {
    value: { weekday: "sábado", artist: "Enedir Mesquita" },
    status: "confirmed",
    source: "Arte \"Todos os sábados, música ao vivo com Enedir Mesquita\" do Instagram da casa",
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  /** Start time of the Saturday show is not on the art. */
  liveMusicTime: {
    value: null as string | null,
    status: "toConfirm",
    source: "Não informado na arte",
    checkedOn: CHECKED_ON,
  } satisfies Fact<string | null>,
} as const;

const mapsQuery = encodeURIComponent(
  `Nápole Pizzaria, ${business.address.value.street}, ${business.address.value.district}, Torres - RS`,
);

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const wazeUrl = `https://waze.com/ul?q=${mapsQuery}&navigate=yes`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
