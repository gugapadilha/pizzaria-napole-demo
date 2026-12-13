import { IMAGE_WIDTHS } from "./image-widths";

interface LoaderArgs {
  src: string;
  width: number;
}

const LARGEST_WIDTH = IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1] ?? 1080;

/**
 * Maps next/image requests to the pre-built WebP variants in public/img,
 * so the site works on any static host without an image server.
 * `src` is the photo key, e.g. "pizza-carne".
 */
export default function imageLoader({ src, width }: LoaderArgs): string {
  const variant = IMAGE_WIDTHS.find((candidate) => candidate >= width) ?? LARGEST_WIDTH;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${basePath}/img/${src}-${variant}.webp`;
}
