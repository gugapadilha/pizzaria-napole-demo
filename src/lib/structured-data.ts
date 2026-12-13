import { business } from "@/content/business";
import { formatBRL } from "@/lib/format";

/** Restaurant JSON-LD with verified facts only (street number and hours wait for the owner). */
export function restaurantJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Nápole Pizzaria",
    servesCuisine: ["Pizza", "Italiana"],
    telephone: business.phone.value.tel,
    priceRange: `${formatBRL(business.rodizioPrices.value.withSoftDrinks)} – ${formatBRL(business.rodizioPrices.value.withDraftBeer)}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.state,
      postalCode: business.address.value.postalCode,
      addressCountry: "BR",
    },
  };
}
