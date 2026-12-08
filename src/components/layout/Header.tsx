import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { Locale, SiteContent } from '../../content/content';
import { EXPO_OUT } from '../../lib/smoothScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface HeaderProps {
  content: SiteContent;
  locale: Locale;
  onToggleLocale: () => void;
  activeDrawer: 'none' | 'nav' | 'tickets';
  onToggleNav: () => void;
  onToggleTickets: () => void;
  onNavigateHref: (href: string) => void;
}

export function Header({
  content,
  locale,
  onToggleLocale,
  activeDrawer,
  onToggleNav,
  onToggleTickets,
  onNavigateHref,
}: HeaderProps) {
  const isNavOpen = activeDrawer === 'nav';
  const isTicketsOpen = activeDrawer === 'tickets';
  const headerRef = useRef<HTMLElement>(null);
  const desktopRailRef = useRef<HTMLElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (!desktopRailRef.current) return;
        gsap.from(desktopRailRef.current, {
          xPercent: 100,
          duration: 0.9,
          delay: 0.3,
          ease: EXPO_OUT,
        });
      });

      mm.add('(max-width: 1023px)', () => {
        if (!mobileBarRef.current) return;
        gsap.from(mobileBarRef.current, {
          yPercent: -100,
          duration: 0.85,
          delay: 0.25,
          ease: EXPO_OUT,
        });
      });
    }, headerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <header ref={headerRef} aria-label="Primary navigation">
      {/* Desktop Fixed Vertical Right Rail (65px wide) */}
      <aside
        ref={desktopRailRef}
        className="fixed top-0 right-0 z-50 hidden h-screen w-[65px] flex-col items-center justify-between border-l border-black/10 bg-[var(--white)] lg:flex"
      >
        {/* Top: Hamburger + Site Name */}
        <div className="flex w-full flex-col items-center">
          <button
            type="button"
            onClick={onToggleNav}
            aria-label={isNavOpen ? content.header.menuCloseAria : content.header.menuOpenAria}
            aria-expanded={isNavOpen}
            className="flex h-[65px] w-full cursor-pointer items-center justify-center border-b border-black/10 text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--bg)]"
          >
            {isNavOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>

          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHref('#hero');
            }}
            className="mt-[20px] select-none py-[8px] text-[1.4rem] tracking-[0.06em] text-[var(--ink)] uppercase transition-opacity hover:opacity-70"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {content.meta.siteName} {locale === 'en' ? '12TH' : '12E'}
          </a>
        </div>

        {/* Middle: 3 Vertical Links */}
        <nav aria-label="Section shortcuts" className="flex flex-col items-center gap-[24px]">
          {content.header.verticalLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHref(link.href);
              }}
              className="whitespace-nowrap py-[4px] text-[1.4rem] text-[var(--ink)] transition-opacity duration-200 hover:opacity-55"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Bottom: Language Toggle + 160px Green Get Passes Block */}
        <div className="flex w-full flex-col items-center">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={content.header.langToggleAria}
            className="flex h-[48px] w-full cursor-pointer items-center justify-center border-t border-black/10 text-[1.4rem] text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--bg)]"
          >
            {content.header.langToggleLabel}
          </button>

          <button
            type="button"
            onClick={onToggleTickets}
            aria-expanded={isTicketsOpen}
            className="group relative flex h-[160px] w-full cursor-pointer items-center justify-center overflow-hidden bg-[var(--accent)] text-[var(--ink)] transition-colors duration-300"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--ink)] transition-transform duration-400 ease-[var(--ease-expo-out)] group-hover:scale-y-100"
            />
            <span
              className="relative z-10 whitespace-nowrap text-[1.5rem] uppercase tracking-[0.04em] transition-colors duration-300 group-hover:text-[var(--accent)]"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              {content.header.getPassesLabel}
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Fixed Top Bar (60px tall) */}
      <div
        ref={mobileBarRef}
        className="fixed top-0 right-0 left-0 z-50 flex h-[60px] items-center justify-between border-b border-black/10 bg-[var(--white)] px-[12px] lg:hidden"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHref('#hero');
          }}
          className="shrink-0 whitespace-nowrap text-[1.8rem] tracking-[-0.02em] text-[var(--ink)] uppercase"
        >
          {content.meta.siteName}
        </a>

        <div className="flex items-center gap-[8px]">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={content.header.langToggleAria}
            className="flex h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-[5px] border border-black/15 px-[10px] text-[1.4rem] text-[var(--ink)] whitespace-nowrap shrink-0"
          >
            {content.header.langToggleLabel}
          </button>

          <button
            type="button"
            onClick={onToggleTickets}
            aria-expanded={isTicketsOpen}
            className="flex h-[40px] cursor-pointer items-center justify-center rounded-[5px] bg-[var(--accent)] px-[14px] text-[1.4rem] text-[var(--ink)] whitespace-nowrap shrink-0"
          >
            {content.header.getPassesLabel}
          </button>

          <button
            type="button"
            onClick={onToggleNav}
            aria-label={isNavOpen ? content.header.menuCloseAria : content.header.menuOpenAria}
            aria-expanded={isNavOpen}
            className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[5px] text-[var(--ink)] shrink-0"
          >
            {isNavOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>
        </div>
      </div>
    </header>
  );
}
