# FoundersLLC

Independent US LLC formation comparison site built with Astro, Tailwind CSS v4, and TypeScript.

- **Live domain:** https://foundersllc.online
- **Stack:** Astro (static output), Tailwind CSS v4 via `@tailwindcss/vite`, TypeScript
- **Hosting:** Cloudflare Pages
- **Content language:** English

## Local development

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # Astro + TypeScript diagnostics
npm run build     # static build to dist/
npm run preview   # preview the production build
```

On Windows PowerShell, use `npm.cmd` if script execution is restricted.

## Deploy to Cloudflare Pages

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 20 or newer |

The site is fully static. `public/_redirects` and `public/_headers` are copied to `dist` and picked up by Cloudflare Pages.

## Affiliate redirects

All partner links use clean on-site paths such as `/go/northwest`. Cloudflare Pages applies the rules in `public/_redirects`.

Before launch, replace each destination in `public/_redirects` with your real affiliate tracking URL. Keep the `/go/...` paths unchanged so the site content does not need to be edited. Both trailing-slash and non-trailing-slash variants are defined.

Affiliate destinations, prices, and ratings live in `src/data/affiliates.ts`.

## Where to update content

| What | File |
| --- | --- |
| Domain, email, disclosure text, update date | `src/lib/site.ts` |
| Provider pricing, ratings, pros/cons, affiliate IDs | `src/data/affiliates.ts` |
| State fees, annual requirements, tax treatment, agencies | `src/data/states.ts` |
| Global theme tokens and accent palettes | `src/styles/global.css` |
| Navigation and footer links | `src/components/Navbar.astro`, `src/components/Footer.astro` |
| Homepage sections | `src/pages/index.astro` |
| State guide template | `src/pages/states/[state].astro` |

After changing state or provider data, run `npm run build` and spot-check a few state pages plus the calculator.

## Theming

- Light theme is the default; dark mode is stored in `localStorage` under `fl-theme`.
- Five accent themes (Cobalt Blue, Emerald Slate, Deep Indigo, Warm Amber, Steel Teal) are stored under `fl-accent`.
- Add or adjust accents in `src/styles/global.css` and in the `accents` array in `src/components/ThemeControls.astro`.

## SEO and content notes

- Canonicals, Open Graph, Twitter cards, and JSON-LD are generated in `src/layouts/BaseLayout.astro` and `src/lib/schema.ts`.
- `src/pages/sitemap-index.xml` is produced by `@astrojs/sitemap`; `robots.txt` points to it.
- `src/pages/404.astro` is emitted as `dist/404.html` and excluded from the sitemap.
- Fees are manually verified against official state agencies and carry a "verified" date. Re-verify before each update cycle.
- The site is an independent comparison resource, not a law firm or CPA firm. Keep the legal disclaimer in `src/components/Footer.astro` intact.

## Project structure

```
src/
  components/   reusable UI (calculator, tables, cards, nav, footer)
  data/         affiliate and state datasets
  layouts/      BaseLayout with head, theme boot script, JSON-LD
  lib/          site config, formatting, schema helpers
  pages/        homepage, state directory, 51 state pages, guides, legal pages
  styles/       Tailwind entry and design-system CSS
public/
  _headers      Cloudflare security and cache headers
  _redirects    affiliate /go/* redirects
  favicon.svg
  og.png        1200x630 social image
  robots.txt
```
