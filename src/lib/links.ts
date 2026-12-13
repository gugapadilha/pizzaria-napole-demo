import { business, mapsUrl, wazeUrl } from "@/content/business";

/** All outbound links in one place so integrations can be swapped easily. */
export const links = {
  phone: `tel:${business.phone.value.tel}`,
  maps: mapsUrl,
  waze: wazeUrl,
  /** wa.me link once the owner confirms the number; null keeps the button disabled. */
  whatsapp: business.whatsapp.value ? `https://wa.me/${business.whatsapp.value}` : null,
  /** Delivery app store page once confirmed. */
  deliveryApp: business.deliveryAppUrl.value,
  instagram: business.instagram.value?.url ?? null,
} as const;
