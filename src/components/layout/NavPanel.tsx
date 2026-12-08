import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import { SiteContent } from '../../content/content';
import { EXPO_OUT } from '../../lib/smoothScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ArrowIcon } from '../anim/ArrowIcon';
import { TextRollButton } from '../anim/TextRollButton';

interface NavPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTickets: () => void;
  onNavigateHref: (href: string) => void;
  content: SiteContent;
}

export function NavPanel({
  isOpen,
  onClose,
  onOpenTickets,
  onNavigateHref,
  content,
}: NavPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!isOpen || !panel || !backdrop) return;

    const ctx = gsap.context(() => {
      const items = panel.querySelectorAll('[data-nav-stagger]');

      if (reducedMotion) {
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        gsap.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        return;
      }

      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      gsap.fromTo(
        panel,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.65, ease: EXPO_OUT }
      );
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.055,
          delay: 0.14,
          ease: EXPO_OUT,
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.navPanel.heading}
      className="fixed inset-0 z-40"
    >
      <div
        ref={backdropRef}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-black/45"
      />

      <div
        ref={panelRef}
        className="fixed top-[60px] right-0 bottom-0 left-0 flex flex-col justify-between overflow-y-auto bg-[var(--white)] p-[24px] text-[var(--ink)] lg:top-0 lg:right-[65px] lg:left-auto lg:w-[540px] lg:p-[36px]"
      >
        <div>
          <div
            data-nav-stagger
            className="flex items-center justify-between border-b border-black/10 pb-[20px]"
          >
            <div>
              <p className="type-small text-[var(--muted)]">{content.navPanel.heading}</p>
              <p className="type-small mt-[6px] text-[var(--ink)]">{content.navPanel.venueNote}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={content.header.menuCloseAria}
              className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[5px] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:bg-[var(--accent)]"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </div>

          <nav aria-label={content.navPanel.heading} className="mt-[28px] flex flex-col">
            {content.navPanel.links.map((item) => (
              <a
                key={item.id}
                data-nav-stagger
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  onNavigateHref(item.href);
                }}
                className="group flex items-center justify-between border-b border-black/10 py-[18px] text-[var(--ink)] transition-colors hover:text-black"
              >
                <span className="flex items-baseline gap-[14px]">
                  <span className="type-small tabular-nums text-[var(--muted)] transition-colors group-hover:text-[var(--ink)]">
                    {item.index}
                  </span>
                  <span className="type-h3">{item.label}</span>
                </span>
                <ArrowIcon
                  size={20}
                  immediate
                  className="text-[var(--muted)] transition-transform duration-300 ease-[var(--ease-expo-out)] group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-[var(--ink)]"
                />
              </a>
            ))}
          </nav>
        </div>

        <div data-nav-stagger className="mt-[32px] flex flex-col gap-[16px] pt-[16px]">
          <TextRollButton
            variant="dark"
            onClick={() => {
              onClose();
              onOpenTickets();
            }}
            icon={<ArrowIcon size={18} immediate />}
            className="w-full py-[18px] text-[1.8rem]"
          >
            {content.navPanel.secondaryCta}
          </TextRollButton>
          <p className="type-small text-[var(--muted)]">
            {content.meta.siteName} · {content.meta.edition} · {content.meta.city}
          </p>
        </div>
      </div>
    </div>
  );
}
