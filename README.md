# NORTHBOUND 12th Edition — Montréal Technology & Leadership Summit

Production-hardened Vite + React 19 + TypeScript editorial marketing site for **NORTHBOUND 12th Edition** (October 13–15, 2027 · Montréal). Built with GSAP + ScrollTrigger, singleton Lenis smooth scrolling, Tailwind CSS v4, bilingual EN/FR state, build-time React streaming prerendering, Vercel edge security headers, and a validated serverless newsletter endpoint.

## Architecture Overview

- **Entry & Prerendering**:
  - `src/main.tsx` hydrates prerendered HTML (`hydrateRoot`) wrapped in `StrictMode` and `ErrorBoundary`, deferring telemetry initialization onto idle callbacks.
  - `src/entry-server.tsx` + `scripts/prerender.mjs` execute React 19 `renderToReadableStream` (`await stream.allReady`) during `npm run build` to inject full semantic HTML and Schema.org `Event` JSON-LD into `dist/index.html`.
- **Code Splitting & Media**:
  - `Hero` and `Header` load eagerly in the initial bundle (`149.14 kB` gzipped) with preloaded self-hosted `Inter Tight` `.woff2` fonts and `<picture>` AVIF/WebP hero media.
  - All 11 below-the-fold sections and drawer modals (`NavPanel`, `TicketsPanel`) are code-split via `React.lazy`, while `split-type`, `gsap/Draggable`, `@sentry/react`, and `web-vitals` load dynamically on demand.
  - `scripts/optimize-media.mjs` builds responsive `640 / 1024 / 1600` AVIF, WebP, and JPG variants, a `1200×630` OpenGraph card, icon sets, and compact muted `summit-atrium` WebM/MP4 video loops.
- **Content & Internationalization (`en` / `fr`)**:
  - All UI copy, aria labels, ticket tiers, UTM parameters, dates, and partner records live in `src/content/content.ts` and are validated against Zod schemas in `src/content/schema.ts`.
- **Serverless Newsletter & Checkout**:
  - `api/newsletter.ts` exposes `POST /api/newsletter` with Zod schema validation, body size caps (`2048 B`), honeypot bot filtering, sliding-window per-IP rate limiting, and SSRF-validated external webhook forwarding (`NEWSLETTER_WEBHOOK_URL`).
  - `TicketsPanel.tsx` constructs `https:` UTM-parameterized external checkout links via `buildCheckoutUrl()`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server on `http://localhost:3000` |
| `npm run build` | Client Vite build + SSR build + prerender `dist/index.html` + cleanup `dist-server` |
| `npm run preview` | Serve production `dist/` on `http://localhost:4173` |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint with `--max-warnings 0` (TS + React Hooks + `jsx-a11y`) |
| `npm run format:check` | Verify Prettier formatting across repository |
| `npm test` | Run Vitest unit & StrictMode ScrollTrigger cleanup suite |
| `npm run test:e2e` | Run Playwright E2E, viewport overflow, reduced-motion, and Axe WCAG 2.2 AA tests |
| `npm run media:optimize` | Regenerate responsive AVIF/WebP/JPG images, favicons, OG card, and atrium video loops |

## Environment Variables

Configure via `.env.local` or Vercel Project Environment Variables (never commit secrets):

| Variable | Scope | Default | Description |
| --- | --- | --- | --- |
| `VITE_SITE_URL` | Client | `https://northbound-summit.com` | Canonical site origin for metadata and prerendered JSON-LD |
| `VITE_SENTRY_DSN` | Client | `""` | Optional Sentry browser DSN (ignored when DNT/GPC/opt-out active) |
| `VITE_ENABLE_ANALYTICS` | Client | `false` | Set `'true'` to enable privacy-gated `web-vitals` reporting |
| `NEWSLETTER_WEBHOOK_URL` | Server (`api/`) | `""` | External HTTPS webhook receiving validated newsletter signups |
| `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT` | CI Build | unset | Enables Sentry Vite source-map upload during production build |

## Deployment (Vercel)

`vercel.json` enforces strict CSP (no `unsafe-inline` in `script-src`), HSTS preload, `X-Frame-Options: DENY`, immutable 1-year caching for `/assets/*`, `/media/*`, `/fonts/*`, `/icons/*`, `must-revalidate` HTML headers, and apex domain redirect (`www` -> root). Push to `main`/`master` triggers `.github/workflows/ci.yml` including Playwright + Lighthouse CI assertions.
