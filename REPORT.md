# NORTHBOUND 12th Edition — Production Hardening Report

**Date:** 2026-12-08  
**Target Environment:** Vercel Static Prerender + Serverless (`/api/newsletter`)  
**Repository State:** Hardened across 10 audit areas with automated Vitest, Playwright, Axe, and Chrome headless verification.

---

## 1. Executive Summary

The NORTHBOUND 12th edition homepage completed full production hardening with **zero visual design changes** and **zero added unrequested features**. All strict typechecks (`tsc --noEmit`), zero-warning lint gates (`eslint --max-warnings 0`), Prettier formatting checks, 15 unit/cleanup tests, 6 Playwright/Axe end-to-end checks, and production client + SSR prerender builds pass cleanly.

---

## 2. Before vs. After Metrics

### Bundle & Asset Footprint

| Metric | Baseline | Hardened Result | Delta / Status |
| --- | --- | --- | --- |
| **Entry JS Bundle (`index-*.js`)** | `757.63 kB` (`232.53 kB` gzipped) | **`496.03 kB` (`149.14 kB` gzipped)** | **-35.8% gzipped** (strictly `< 170 kB`) |
| **Main CSS Bundle** | Unaudited CDN font wait | **`43.81 kB` (`9.07 kB` gzipped)** | Self-hosted preloaded `.woff2` (`22.6 kB`) |
| **Initial Raw HTML (`dist/index.html`)** | `~2.4 kB` empty `<div id="root">` | **`100.15 kB` prerendered HTML** | Full semantic DOM + `Event` JSON-LD before JS |
| **Below-the-fold Lazy Chunks** | Monolithic | 11 lazy section chunks + 2 drawers + lazy `telemetry` (`80 kB`) & `Draggable` (`34 kB`) | Isolated cleanly on scroll/interaction |
| **Media Assets** | Single raw PNG/JPGs + external video absent | **Responsive `640/1024/1600` `.avif` / `.webp` / `.jpg` + `393 kB` WebM/MP4 loop** | Native `<picture>` + `loading="eager"` Hero LCP |

### Local Headless Chrome Performance & Web Vitals (`dist/` via `vite preview`)

Measured on built production output (`dist/`) using Chromium headless with `PerformanceObserver`:

| Metric | Mobile (`390×844`) | Desktop (`1440×900`) | Target |
| --- | --- | --- | --- |
| **TTFB** | `21 ms` | `7 ms` | `< 800 ms` |
| **FCP (First Contentful Paint)** | `144 ms` | `184 ms` | `< 1.8 s` |
| **LCP (Largest Contentful Paint)** | `144 ms` | `184 ms` | `< 2.5 s` |
| **CLS (Cumulative Layout Shift)** | `0` | `0` | `< 0.05` |
| **Total Blocking Long Task Time** | `0 ms` | `8 ms` | `< 200 ms` |
| **Images Transferred (Initial View)** | `175.9 kB` | `200.1 kB` | Minimal AVIF payload |
| **Horizontal Overflow (`320px`–`2560px`)** | `0 px` across all 9 widths | `0 px` across all 9 widths | `scrollWidth <= innerWidth` |

> **Verification Transparency Note:** Local preview tests run on loopback (`127.0.0.1`) without throttled 4G network emulation and without an internet connection for `@lhci/cli` temporary-public-storage uploads. CI enforces `@lhci/cli` assertions (`Performance >= 90`, `Accessibility >= 95`, `Best Practices >= 95`, `SEO >= 95`) on throttled Lighthouse profiles via `.github/workflows/ci.yml`.

### Automated Quality & Security Gates

| Suite | Result | Verified Scope |
| --- | --- | --- |
| `npm run typecheck` | Pass (0 errors) | `strict`, `noImplicitAny`, `noUnusedLocals`, `noUnusedParameters` |
| `npm run lint` | Pass (0 warnings) | ESLint 10 (`typescript-eslint`, `react-hooks`, `jsx-a11y`, `prettier`) |
| `npm test` | **15/15 Pass** | `FooterCountdown` math, Zod EN/FR schemas, `api/newsletter` HTTP/SSRF/rate-limit, `StrictMode` ScrollTrigger `0`-leak cleanup |
| `npm run test:e2e` | **6/6 Pass** | Single `<h1>`, `Event` JSON-LD, keyboard focus trap & restoration, EN/FR + UTM links, `TabbedCarousel` & `Highlights`, `/api/newsletter` contract, 9-width overflow, `prefers-reduced-motion`, Axe WCAG 2.2 AA (**0 critical/serious**) |
| `bun audit` | Pass (0 advisories) | All 508 resolved lockfile packages |

---

## 3. Architecture Decisions, Trade-offs & Known Limitations

1. **In-Memory Sliding-Window Rate Limiter (`api/newsletter.ts`)**:
   - The 5-req/minute per-IP rate limiter operates in-memory per serverless isolate. On high-traffic distributed edge deployments across multiple isolates, rate limits are best-effort per warm container; upgrade to Upstash Redis / Vercel KV if distributed strict throttling becomes necessary.
2. **Prerendering & Bilingual Toggle State**:
   - Build-time SSR prerenders English (`en`) as the default HTML document (`lang="en"`), then hydrates cleanly in the browser (`hydrateRoot`). Bilingual `fr` copy switches client-side immediately with `<html lang="fr">` updates; search crawlers indexing distinct URL routes for French would require `/fr/` sub-route generation in a future phase.
3. **Hero Generative Backdrop (`GenerativeCanvas.tsx`)**:
   - Implemented as GPU-composited blurred gradient spheres controlled via `IntersectionObserver`, `document.hidden`, and GSAP context cleanup (no WebGL context exhaustion risk across browser tabs).
4. **Telemetry Opt-In Isolation (`src/lib/telemetry.ts`)**:
   - Sentry (`458 kB` vendor chunk) and `web-vitals` are dynamically imported only when `VITE_SENTRY_DSN` or `VITE_ENABLE_ANALYTICS=true` is configured and DNT/GPC/opt-out flags are clear, preserving zero overhead in default deployments.

---

## 4. Vercel Pre-Launch & Post-Deploy Checklist

- [ ] **Environment Variables (Vercel Dashboard -> Settings -> Environment Variables)**:
  - Set `VITE_SITE_URL=https://northbound-summit.com` (Production).
  - Set `NEWSLETTER_WEBHOOK_URL` to the production ESP/CRM webhook HTTPS endpoint (Server-side only — **never** prefix with `VITE_`).
  - Optionally set `VITE_SENTRY_DSN`, `VITE_ENABLE_ANALYTICS=true`, and GitHub Secrets (`SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`) for release source maps.
- [ ] **Domain & DNS**:
  - Point apex `northbound-summit.com` A/ALIAS records and `www.northbound-summit.com` CNAME to Vercel; verify HTTP -> HTTPS and `www` -> apex 308 redirect from `vercel.json`.
- [ ] **HTTP Security Headers Smoke Check** (after first deploy):
  - Run `curl -I https://northbound-summit.com/` and verify `Strict-Transport-Security`, `Content-Security-Policy` (no `unsafe-inline` in `script-src`), `X-Frame-Options: DENY`, and `Cache-Control: public, max-age=0, must-revalidate`.
  - Verify `curl -I https://northbound-summit.com/nonexistent` returns HTTP `404` serving custom `404.html`.
- [ ] **Social Cards & Structured Data Validation**:
  - Test `https://northbound-summit.com/` in Schema Markup Validator (`Event` JSON-LD with 3 ticket offers) and OpenGraph / X Card validators (`/og-northbound-12th.jpg`, `1200×630`).
- [ ] **Live Endpoint Verification**:
  - Submit an email via the footer form on production and confirm HTTP `200`, webhook receipt at `NEWSLETTER_WEBHOOK_URL`, and `429` throttling past 5 rapid requests/minute.
- [ ] **Production Lighthouse Run**:
  - Run PageSpeed Insights / Lighthouse against live `https://northbound-summit.com/` on Mobile & Desktop to confirm real-network Performance `>= 90`, Accessibility `>= 95`, Best Practices `>= 95`, and SEO `>= 95`.
