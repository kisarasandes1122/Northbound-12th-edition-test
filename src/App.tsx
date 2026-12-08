import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Locale, SITE_CONTENT } from './content/content';
import type { SmoothScrollController } from './lib/smoothScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Header } from './components/layout/Header';
import { Hero } from './sections/Hero';

const Cursor = lazy(() =>
  import('./components/layout/Cursor').then((mod) => ({ default: mod.Cursor }))
);
const NavPanel = lazy(() =>
  import('./components/layout/NavPanel').then((mod) => ({ default: mod.NavPanel }))
);
const TicketsPanel = lazy(() =>
  import('./components/layout/TicketsPanel').then((mod) => ({ default: mod.TicketsPanel }))
);
const WordsCarousel = lazy(() =>
  import('./sections/WordsCarousel').then((mod) => ({ default: mod.WordsCarousel }))
);
const Speakers = lazy(() =>
  import('./sections/Speakers').then((mod) => ({ default: mod.Speakers }))
);
const VideoBanner = lazy(() =>
  import('./sections/VideoBanner').then((mod) => ({ default: mod.VideoBanner }))
);
const TabbedCarousel = lazy(() =>
  import('./sections/TabbedCarousel').then((mod) => ({ default: mod.TabbedCarousel }))
);
const Highlights = lazy(() =>
  import('./sections/Highlights').then((mod) => ({ default: mod.Highlights }))
);
const Stats = lazy(() => import('./sections/Stats').then((mod) => ({ default: mod.Stats })));
const FeaturedContent = lazy(() =>
  import('./sections/FeaturedContent').then((mod) => ({ default: mod.FeaturedContent }))
);
const Partners = lazy(() =>
  import('./sections/Partners').then((mod) => ({ default: mod.Partners }))
);
const FooterCountdown = lazy(() =>
  import('./sections/FooterCountdown').then((mod) => ({ default: mod.FooterCountdown }))
);
const Footer = lazy(() => import('./sections/Footer').then((mod) => ({ default: mod.Footer })));

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [activeDrawer, setActiveDrawer] = useState<'none' | 'nav' | 'tickets'>('none');
  const reducedMotion = useReducedMotion();
  const scrollControllerRef = useRef<SmoothScrollController | null>(null);
  const activeDrawerRef = useRef(activeDrawer);

  const content = SITE_CONTENT[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    let cancelled = false;
    let controller: SmoothScrollController | null = null;

    void import('./lib/smoothScroll').then(({ initSmoothScroll }) => {
      if (cancelled) return;
      controller = initSmoothScroll(reducedMotion);
      scrollControllerRef.current = controller;
      controller.setLocked(activeDrawerRef.current !== 'none');
    });

    return () => {
      cancelled = true;
      controller?.destroy();
      scrollControllerRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    activeDrawerRef.current = activeDrawer;
    scrollControllerRef.current?.setLocked(activeDrawer !== 'none');
  }, [activeDrawer]);

  const handleToggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'en' ? 'fr' : 'en'));
  }, []);

  const handleNavigateHref = useCallback((href: string | number) => {
    if (scrollControllerRef.current) {
      scrollControllerRef.current.scrollTo(href);
      return;
    }
    if (typeof href === 'number') {
      window.scrollTo({ top: href });
    } else if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        {content.meta.skipToContent}
      </a>

      <ErrorBoundary scope="section">
        <Suspense fallback={null}>
          <Cursor />
        </Suspense>
      </ErrorBoundary>

      <Header
        content={content}
        onToggleLocale={handleToggleLocale}
        activeDrawer={activeDrawer}
        onToggleNav={() => setActiveDrawer((prev) => (prev === 'nav' ? 'none' : 'nav'))}
        onToggleTickets={() => setActiveDrawer((prev) => (prev === 'tickets' ? 'none' : 'tickets'))}
        onNavigateHref={handleNavigateHref}
      />

      <Suspense fallback={null}>
        <NavPanel
          isOpen={activeDrawer === 'nav'}
          onClose={() => setActiveDrawer('none')}
          onOpenTickets={() => setActiveDrawer('tickets')}
          onNavigateHref={handleNavigateHref}
          content={content}
        />
      </Suspense>

      <Suspense fallback={null}>
        <TicketsPanel
          isOpen={activeDrawer === 'tickets'}
          onClose={() => setActiveDrawer('none')}
          content={content}
          locale={locale}
        />
      </Suspense>

      <main id="main-content" className="nb-main-shell">
        <ErrorBoundary scope="section">
          <Hero content={content} onOpenTickets={() => setActiveDrawer('tickets')} />
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[100vh] bg-[var(--ink)]" />}>
            <WordsCarousel content={content} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[600px] bg-[var(--bg)]" />}>
            <Speakers content={content} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[520px] bg-[var(--bg)]" />}>
            <VideoBanner content={content} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[100vh] bg-[var(--bg)]" />}>
            <TabbedCarousel content={content} locale={locale} onScrollTo={handleNavigateHref} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[600px] bg-[var(--bg)]" />}>
            <Highlights content={content} onScrollTo={handleNavigateHref} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[600px] bg-[var(--bg)]" />}>
            <Stats content={content} locale={locale} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[520px] bg-[var(--bg)]" />}>
            <FeaturedContent content={content} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[420px] bg-[var(--bg)]" />}>
            <Partners content={content} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[480px] bg-[var(--bg)]" />}>
            <FooterCountdown content={content} />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary scope="section">
          <Suspense fallback={<div className="min-h-[420px] bg-[var(--ink)]" />}>
            <Footer
              content={content}
              locale={locale}
              onToggleLocale={handleToggleLocale}
              onOpenTickets={() => setActiveDrawer('tickets')}
              onNavigateHref={handleNavigateHref}
            />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}
