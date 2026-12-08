# Changelog

All notable production-hardening changes to **NORTHBOUND 12th Edition** are documented chronologically by audit area.

## [1.0.0] - 2026-12-08

### Area 1: Code Quality & Correctness
- **TypeScript Strictness**: Enabled `strict`, `noImplicitAny`, `strictNullChecks`, `noUnusedLocals`, `noUnusedParameters`, and `noFallthroughCasesInSwitch` in `tsconfig.json`; disallowed `allowJs`.
- **ESLint & Prettier**: Configured ESLint 10 flat config (`@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-config-prettier`) with `--max-warnings 0` plus `.prettierrc`.
- **Dependency & Dead Code Cleanup**: Removed unused dependencies (`@google/genai`, `express`, `motion`, `@types/express`, `dotenv`), pinned all dependency versions cleanly in `package.json`, and removed dead `verificationSection` from `src/content/content.ts`.
- **Error Isolation**: Added `src/components/common/ErrorBoundary.tsx` wrapping the root `<App />` (`StrictMode` enabled) and isolating `Cursor` and every animated page section independently.
- **Content Centralization & Schema**: Moved all remaining hardcoded aria-labels, currency symbols, fallback badges, partner wordmarks, and checkout/UTM config into `src/content/content.ts`, backed by a Zod validation schema in `src/content/schema.ts`.
- **Hooks & A11y Polish**: Migrated `useMatchMedia` / `useReducedMotion` to SSR-safe `useSyncExternalStore`, fixed modal backdrop semantics (`FeaturedContent`, `Partners`), and replaced non-interactive `tabIndex` cards with accessible button toggles in `Speakers` and `Highlights`.

### Area 2: Animation Lifecycle & Stability
- **Singleton Lenis & Scroll Lock**: Upgraded `src/lib/smoothScroll.ts` to enforce a single Lenis instance, expose `setLocked` scroll lock synchronized with `NavPanel` / `TicketsPanel` open state, configure `ScrollTrigger` (`ignoreMobileResize: true`), refresh triggers after `document.fonts.ready` / window load, and debounce width-only resize refreshes.
- **Visibility & Offscreen Pausing**: Added `src/hooks/useDocumentVisible.ts` and `IntersectionObserver` pausing across `GenerativeCanvas` and `FooterCountdown` so offscreen animations and hidden browser tabs consume zero animation frames; paused `gsap.globalTimeline` and `lenis` automatically when `document.hidden` is true.
- **Transform/Opacity-Only & `will-change` Discipline**: Replaced `top` animation on `.skip-link` with `translateY`, removed permanent `will-change-transform` CSS classes from `ParallaxImage`, `GradientWipe`, `VideoBanner`, `FooterCountdown`, and `Cursor`, scoping `will-change` strictly to active tween/scroll windows.
- **Leak Prevention**: Fixed `ResizeObserver` and `Draggable` cleanup placement in `Highlights.tsx` outside `gsap.context` callbacks and added `invalidateOnRefresh: true` on `TabbedCarousel` scroll triggers.

### Area 3: Performance & Core Web Vitals Architecture
- **Code Splitting & Bundle Slimming**: Lazy-loaded below-the-fold sections and drawer components in `src/App.tsx`, dynamically imported `split-type`, `gsap/Draggable`, and `lib/smoothScroll`, extracted lightweight CSS keyframe reveals for `Hero` / `Header` / immediate `ArrowIcon`, and configured `rollup-plugin-visualizer` (`reports/bundle-stats.html`). Entry JS shrunk from `757.63 kB` (`232.53 kB` gzipped) to `494.22 kB` (`148.62 kB` gzipped).
- **Self-Hosted Preloaded Fonts**: Removed external Google Fonts links, self-hosted `Inter Tight` weight 500 (`latin` & `latin-ext` `.woff2`) in `public/fonts/`, preloaded the primary latin face in `index.html`, and added metric-adjusted `Inter Tight Fallback` in `src/index.css`.
- **Responsive AVIF/WebP Media & Constrained Video**: Added `scripts/optimize-media.mjs` (`sharp` + `ffmpeg`) to build `640/1024/1600` `.avif`/`.webp`/`.jpg` variants, a `1200x630` OpenGraph card, app icons, and seamless `summit-atrium` `.webm`/`.mp4` loops + posters. Created `ResponsivePicture`, prioritized and preloaded the Hero LCP image without `opacity-0` delay, and upgraded `VideoBanner` with offscreen/`hidden`/`saveData`/`2g|3g` fallbacks plus a pause/play toggle.
- **Progressive Enhancement**: Added external CSP-safe `public/js-init.js` and `<noscript>` fallback visibility rules.

### Area 4: Responsive & Cross-Browser Resilience
- **Browser Targets**: Added `.browserslistrc` targeting last 2 versions of Chrome, Firefox, Edge, Safari, iOS Safari, and ChromeAndroid.
- **Dynamic Viewport & Safe-Area Insets**: Enabled `viewport-fit=cover` in `index.html`, added CSS `env(safe-area-inset-*)` tokens, applied safe-area offsets to `Header`, `NavPanel`, `TicketsPanel`, `Footer`, `.nb-grid`, and `.nb-main-shell`, and migrated pinned/full-screen containers (`WordsCarousel`, `TabbedCarousel`, `Header`) to `svh`/`dvh` units with `vh` fallbacks.
- **Zero-Overflow Fluid Typography & Feature Fallbacks**: Added 320px-safe `clamp()` floors on `.type-h1`, `.type-h2`, `.type-h3`, `Hero` CTA text, `WordsCarousel`, `FooterCountdown`, and `Footer` mega CTA; added `@supports` fallbacks (`.nb-blend-overlay`, `.nb-blend-lighten`) and `touch-action: pan-y` on horizontal speaker and highlight carousels.

### Area 5: Accessibility (WCAG 2.2 AA)
- **WCAG Contrast Remediation**: Introduced `--muted-light: #595959` (`>= 6.26:1` on `#f2f2f2`, `7.00:1` on `#ffffff`) across light-surface typography in `Hero`, `NavPanel`, `TicketsPanel`, `Speakers`, `TabbedCarousel`, `Highlights`, `FeaturedContent`, and `Partners`, while adding subtle contrast scrims behind gradient-surface white text in `FooterCountdown` and `Footer`.
- **Focus Trap & Focus Restoration**: Implemented `src/hooks/useFocusTrap.ts` (`Tab`/`Shift+Tab` trapping, `Escape` dismissal, and trigger focus restoration) across `NavPanel`, `TicketsPanel`, `FeaturedContent`, and `Partners` modals.
- **WAI-ARIA Semantics & Keyboard Controls**: Added `role="tablist"`/`role="tab"`/`role="tabpanel"` roving focus (`ArrowLeft`/`ArrowRight`/`Home`/`End`) in `TabbedCarousel`, keyboard slider controls + `aria-valuetext` + `aria-roledescription` in `Highlights`, and screen-reader-safe `aria-label` headings wrapping `SplitType` spans in `SplitHeading` and `TabbedCarousel`.

### Area 6: SEO, Metadata, Sharing & Build-Time Prerendering
- **Build-Time React Streaming SSR**: Added `src/entry-server.tsx` (`renderToReadableStream` + `stream.allReady`), `scripts/prerender.mjs`, and `hydrateRoot` in `src/main.tsx` so raw `dist/index.html` ships full crawlable semantic markup (`99.6 kB`) and dynamically generated Schema.org `Event` JSON-LD (including ticket `Offer` tiers, venue coordinates, and `og:image`).
- **Single H1 & SEO Assets**: Unified `Hero` onto a single semantic `<h1>` across breakpoints, added `<link rel="canonical">`, `og:url`, `public/site.webmanifest`, `public/robots.txt`, `public/sitemap.xml`, custom `public/404.html`, SVG/PNG favicons (`16/32/180/192/512`), and Zod-typed `VITE_SITE_URL` handling in `src/lib/env.ts`.

### Area 7: Security, Headers & Environment Hygiene
- **Vercel Edge Security Headers & Cache Policy**: Added `vercel.json` with strict `Content-Security-Policy` (no `unsafe-inline` in `script-src`, `frame-ancestors 'none'`, `object-src 'none'`), HSTS preload (`max-age=63072000`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, immutable 1-year asset caching (`/assets`, `/media`, `/fonts`, `/icons`), `must-revalidate` HTML caching, and permanent `www` redirect.
- **Environment & Audit Check**: Cleaned `.env.example` to list only explicit client (`VITE_SITE_URL`, `VITE_SENTRY_DSN`, `VITE_ENABLE_ANALYTICS`) and server-only (`NEWSLETTER_WEBHOOK_URL`) variables with zero secrets; verified zero vulnerabilities via `bun audit`.

### Area 8: Forms, Serverless Newsletter API & UTM Ticket Checkout
- **Validated Serverless Subscription Route (`api/newsletter.ts`)**: Added `POST /api/newsletter` handler enforcing JSON content-type, payload size cap (`2048` bytes), Zod email/locale validation, honeypot bot filtering, sliding-window per-IP rate limiting (`429`), and SSRF-checked optional `NEWSLETTER_WEBHOOK_URL` forwarding (`https:` external hosts only).
- **Newsletter UX Hardening**: Wired `Footer.tsx` to `POST /api/newsletter` with double-submit lock (`disabled` submitting state), accessible hidden honeypot field, and `aria-live="polite"` error/success feedback.
- **UTM Ticket Checkout**: Upgraded `TicketsPanel.tsx` with `buildCheckoutUrl()` appending `tier`, active `locale`, and typed `utm_source` / `utm_medium` / `utm_campaign` / `utm_content` parameters over an `https:` scheme-checked external link (`rel="noopener noreferrer"`).

### Area 9: Automated Verification, StrictMode Cleanup & Axe WCAG 2.2 AA
- **Vitest Unit & Cleanup Suite (`tests/unit/`)**: Configured `vitest.config.ts` and `tests/unit/setup.ts`; added unit specs covering `FooterCountdown` EDT date math & past/boundary states (`countdown.test.ts`), bilingual Zod schema + UTM URL generation (`content.schema.test.ts`), `POST /api/newsletter` validation/rate-limit/honeypot/SSRF guards (`api-newsletter.test.ts`), and React `StrictMode` GSAP/ScrollTrigger cleanup confirming zero leaked triggers on unmount (`animation-cleanup.test.tsx`).
- **WCAG 2.5.3 Fix & Playwright E2E + Axe Suite (`tests/e2e/site.spec.ts`)**: Resolved Axe-detected `label-content-name-mismatch` on `Header` and `Footer` locale toggles by leading `aria-label` with visible text; verified zero console/runtime errors, keyboard focus trapping, `TabbedCarousel` roving focus, `Highlights` controls, `/api/newsletter` payload submission, `prefers-reduced-motion` unpinned layout, zero horizontal overflow across 9 widths (`320px`–`2560px`), and zero critical/serious Axe WCAG 2.2 AA violations.

### Area 10: Observability, CI/CD, Pre-Commit Hooks & Documentation
- **Privacy-Gated Monitoring (`src/lib/telemetry.ts`)**: Dynamically loads `@sentry/react` (strictly when `VITE_SENTRY_DSN` is present) and `web-vitals` (`onCLS`, `onFCP`, `onINP`, `onLCP`, `onTTFB` when `VITE_ENABLE_ANALYTICS=true`), respects `Do Not Track`, `Global Privacy Control`, and `localStorage` opt-out (`nb_telemetry_opt_out=1`), strips emails/cookies/IPs in `beforeSend`, and connects to `ErrorBoundary.tsx` while keeping entry JS at `149.14 kB` gzipped.
- **CI, Source Maps & Git Hooks**: Added `.github/workflows/ci.yml`, `lighthouserc.json`, conditional `@sentry/vite-plugin` upload in `vite.config.ts`, `husky` + `lint-staged` pre-commit checks (`.husky/pre-commit`), `README.md`, and `REPORT.md`.
