# Nápole Pizzaria Torres — demo site

Unofficial preview built by Heroic Spirits to show the Nápole Pizzaria team what
their site could look like. It is **not** the restaurant's official site:

- every page sends `noindex, nofollow` (meta tag + `X-Robots-Tag` header) and
  `robots.txt` disallows everything;
- a visible banner and the footer say it is an unofficial demo;
- anything not confirmed by the restaurant shows a dashed **"a confirmar"** tag
  (see `CONTENT-TODO.md`).

The site lives under the path **`/pizzaria-napole-web-demo`** (Next.js `basePath`),
so it can be served at `https://www.heroicspiritsfate.com/pizzaria-napole-web-demo`
through a rewrite in the Heroic Spirits project.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript (strict)
- CSS Modules + design tokens in `src/app/globals.css`
- Self-hosted fonts (Oswald, Playfair Display, Manrope — SIL OFL) via `next/font/local`
- Pre-optimised WebP photos in `public/img` (320–1080 px) served through a
  custom `next/image` loader, so no image optimisation service is needed
- Light and dark themes: follows the system setting until the visitor picks
  one with the moon/sun button in the header (saved in `localStorage` under
  `napole-theme`; the inline script in `src/lib/theme.ts` sets it before paint)
- Italian touches: flag stripes, the olive-and-basil pattern in
  `src/features/home/assets/italia-pattern.svg` (drawn for this demo) and
  short Italian words over each section (`ItalianTag`, decoration only)
- No environment variables, no backend, no tracking

```
src/
  app/            layout, page, robots, not-found, global styles
  components/     shared UI (buttons, tags, icons) and layout (header, footer, bars)
  content/        business facts and photos (single source of content)
  features/       home (hero, rodízio), delivery combos, live music, location
  lib/            site config, links, image loader, structured data
scripts/          build-static.mjs, optimize_images.py
source-images/    cropped originals used to generate public/img
tests/            node:test unit tests for prices, combos and the "next Saturday" logic
```

## Run locally (Windows PowerShell)

Needs Node.js 22.6 or newer.

```powershell
npm ci
npm run dev
```

Open http://localhost:3000/pizzaria-napole-web-demo

Checks:

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

## Deploy (Vercel, separate project)

1. Create an empty GitHub repository (for example `pizzaria-napole-demo`) and push
   this folder as its root:

   ```powershell
   cd pizzaria-napole-site
   git init
   git add .
   git commit -m "Nápole Pizzaria demo site"
   git branch -M main
   git remote add origin https://github.com/<your-user>/pizzaria-napole-demo.git
   git push -u origin main
   ```

2. In Vercel: **Add New → Project → Import** that repository.
   - Framework preset: **Next.js** (auto-detected)
   - Root directory: `./`
   - Build command / output: defaults
   - Environment variables: none
3. Deploy. Check `https://<project>.vercel.app/pizzaria-napole-web-demo`
   (the bare `https://<project>.vercel.app/` redirects there).
4. In the **Heroic Spirits** Vercel project, set `NAPOLE_DEMO_ORIGIN` to
   the demo's Vercel URL (for example `https://pizzaria-napole-demo.vercel.app`,
   no trailing slash), merge the PR that adds the rewrite and redeploy.

The rewrite must forward the **whole path, prefix included**, because every
page and asset of this demo lives under `/pizzaria-napole-web-demo`:

```
/pizzaria-napole-web-demo          -> ${NAPOLE_DEMO_ORIGIN}/pizzaria-napole-web-demo
/pizzaria-napole-web-demo/:path*   -> ${NAPOLE_DEMO_ORIGIN}/pizzaria-napole-web-demo/:path*
```

No DNS, Cloudflare or DigitalOcean change is needed: the domain already points
at the Heroic Spirits project, which proxies this path to the demo project.

## Other hosts

`npm run build:static` writes a plain static export to `out/`. Because of the
`basePath`, upload the contents of `out/` into a folder named
`pizzaria-napole-web-demo` on the host. The static export cannot send the
`X-Robots-Tag` header, so add it in the host's config (the meta tag and
`robots.txt` are still there).

## Updating content

- Facts (address, phone, hours, WhatsApp, Instagram, rodízio prices, live
  music): `src/content/business.ts`. Each fact has a `status`; set it to
  `"confirmed"` with its value and source once the restaurant confirms it, and
  the "a confirmar" tag or disabled button turns into the real thing
  (WhatsApp and iFood buttons, Instagram links appear by themselves).
- Delivery combos: `src/features/delivery/data.ts`.
- Photos: put new originals in `source-images/`, list them in
  `src/content/photos.ts`, then run `python scripts/optimize_images.py`
  (needs Pillow).
