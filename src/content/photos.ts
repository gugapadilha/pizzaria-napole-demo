/**
 * Fotos de pizzas da casa, tiradas de vídeos do Instagram da Nápole (enviadas
 * pelo Guga), recortadas e convertidas em WebP por scripts/optimize_images.py.
 * As artes de divulgação usam imagens de banco e não entram no site.
 * Uso só para a prévia; trocar pelos originais do dono.
 */
export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const photo = (src: string, alt: string, width: number, height: number): Photo => ({ src, alt, width, height });

export const photos = {
  queijo: photo("queijo", "Fatia de pizza de queijo sendo servida, com o queijo puxando", 490, 750),
  calabresa: photo("calabresa", "Pizza de calabresa gratinada sendo cortada na grelha", 480, 737),
  canela: photo("canela", "Pizza doce com canela cortada em fatias", 490, 746),
  chocolate: photo("doce-chocolate", "Pizza de chocolate com morangos e confeitos coloridos", 490, 372),
  confeitos: photo("doce-confeitos", "Pizza doce branca com morangos, uvas e confeitos coloridos", 490, 375),
} as const;
