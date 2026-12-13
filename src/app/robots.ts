import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** Demo site: block every crawler. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
