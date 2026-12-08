import { useCallback, useEffect, useRef, useState } from 'react';
import { Locale, SITE_CONTENT } from './content/content';
import { initSmoothScroll, SmoothScrollController } from './lib/smoothScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Cursor } from './components/layout/Cursor';
import { Header } from './components/layout/Header';
import { NavPanel } from './components/layout/NavPanel';
import { TicketsPanel } from './components/layout/TicketsPanel';
import { Hero } from './sections/Hero';
import { WordsCarousel } from './sections/WordsCarousel';
import { Speakers } from './sections/Speakers';
import { VideoBanner } from './sections/VideoBanner';
import { TabbedCarousel } from './sections/TabbedCarousel';
import { Highlights } from './sections/Highlights';
import { Stats } from './sections/Stats';
import { FeaturedContent } from './sections/FeaturedContent';
import { Partners } from './sections/Partners';
import { FooterCountdown } from './sections/FooterCountdown';
import { Footer } from './sections/Footer';

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [activeDrawer, setActiveDrawer] = useState<'none' | 'nav' | 'tickets'>('none');
  const reducedMotion = useReducedMotion();
  const scrollControllerRef = useRef<SmoothScrollController | null>(null);

  const content = SITE_CONTENT[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const controller = initSmoothScroll(reducedMotion);
    scrollControllerRef.current = controller;
    return () => {
      controller.destroy();
      scrollControllerRef.current = null;
    };
  }, [reducedMotion]);

  const handleToggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'en' ? 'fr' : 'en'));
  }, []);

  const handleNavigateHref = useCallback((href: string | number) => {
    scrollControllerRef.current?.scrollTo(href);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        {content.meta.skipToContent}
      </a>

      <Cursor />

      <Header
        content={content}
        locale={locale}
        onToggleLocale={handleToggleLocale}
        activeDrawer={activeDrawer}
        onToggleNav={() =>
          setActiveDrawer((prev) => (prev === 'nav' ? 'none' : 'nav'))
        }
        onToggleTickets={() =>
          setActiveDrawer((prev) => (prev === 'tickets' ? 'none' : 'tickets'))
        }
        onNavigateHref={handleNavigateHref}
      />

      <NavPanel
        isOpen={activeDrawer === 'nav'}
        onClose={() => setActiveDrawer('none')}
        onOpenTickets={() => setActiveDrawer('tickets')}
        onNavigateHref={handleNavigateHref}
        content={content}
      />

      <TicketsPanel
        isOpen={activeDrawer === 'tickets'}
        onClose={() => setActiveDrawer('none')}
        content={content}
      />

      <main id="main-content" className="nb-main-shell">
        <Hero
          content={content}
          onOpenTickets={() => setActiveDrawer('tickets')}
        />
        <WordsCarousel content={content} />
        <Speakers content={content} />
        <VideoBanner content={content} />
        <TabbedCarousel
          content={content}
          locale={locale}
          onScrollTo={handleNavigateHref}
        />
        <Highlights content={content} onScrollTo={handleNavigateHref} />
        <Stats content={content} locale={locale} />
        <FeaturedContent content={content} />
        <Partners content={content} />
        <FooterCountdown content={content} />
        <Footer
          content={content}
          locale={locale}
          onToggleLocale={handleToggleLocale}
          onOpenTickets={() => setActiveDrawer('tickets')}
          onNavigateHref={handleNavigateHref}
        />
      </main>
    </div>
  );
}
