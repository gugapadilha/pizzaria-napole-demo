import type { NextConfig } from "next";

import { BASE_PATH } from "./src/lib/site-config";
import { IMAGE_WIDTHS } from "./src/lib/image-widths";

// `npm run build:static` sets STATIC_EXPORT=1 to produce a plain `out/` folder
// for any static host. Vercel uses the normal build, which keeps headers().
const isStaticExport = process.env.STATIC_EXPORT === "1";

const noIndexHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  basePath: BASE_PATH,
  env: { NEXT_PUBLIC_BASE_PATH: BASE_PATH },
  poweredByHeader: false,
  reactStrictMode: true,
  output: isStaticExport ? "export" : undefined,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [...IMAGE_WIDTHS],
    imageSizes: [],
  },
  ...(isStaticExport
    ? {}
    : {
        async headers() {
          return [{ source: "/:path*", headers: noIndexHeaders }];
        },
        async redirects() {
          // The demo only lives under BASE_PATH; send the bare Vercel URL there.
          return [{ source: "/", destination: BASE_PATH, basePath: false, permanent: false }];
        },
      }),
};

export default nextConfig;
