import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, X } from 'lucide-react';
import { Locale, SiteContent, TicketTier } from '../../content/content';
import { EXPO_OUT } from '../../lib/constants';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ArrowIcon } from '../anim/ArrowIcon';
import { TextRollButton } from '../anim/TextRollButton';

interface TicketsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  content: SiteContent;
  locale: Locale;
}

const TIER_TOP_BAR: Record<TicketTier['gradient'], string> = {
  pink: 'bg-grad-pink',
  orange: 'bg-grad-orange',
  purple: 'bg-grad-purple',
};

export function buildCheckoutUrl(
  ticketsPanel: SiteContent['ticketsPanel'],
  tierId: TicketTier['id'],
  locale: Locale
): string | null {
  try {
    const parsed = new URL(ticketsPanel.checkoutBaseUrl);
    if (parsed.protocol !== 'https:') return null;
    parsed.searchParams.set('tier', tierId);
    parsed.searchParams.set('locale', locale);
    parsed.searchParams.set('utm_source', ticketsPanel.utmParams.source);
    parsed.searchParams.set('utm_medium', ticketsPanel.utmParams.medium);
    parsed.searchParams.set('utm_campaign', ticketsPanel.utmParams.campaign);
    parsed.searchParams.set('utm_content', tierId);
    return parsed.toString();
  } catch {
    return null;
  }
}

export function TicketsPanel({ isOpen, onClose, content, locale }: TicketsPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedTierId, setSelectedTierId] = useState<TicketTier['id'] | null>('full-access');

  useFocusTrap(isOpen, panelRef, onClose);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!isOpen || !panel || !backdrop) return;

    const ctx = gsap.context(() => {
      const cards = panel.querySelectorAll('[data-ticket-card]');

      if (reducedMotion) {
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        gsap.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        return;
      }

      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.65, ease: EXPO_OUT });
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.14,
          ease: EXPO_OUT,
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  const selectedTier = content.ticketsPanel.tiers.find((t) => t.id === selectedTierId) ?? null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.ticketsPanel.heading}
      className="fixed inset-0 z-40"
    >
      <div
        ref={backdropRef}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-black/50"
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        className="fixed top-[calc(60px+env(safe-area-inset-top,0px))] right-0 bottom-0 left-0 flex flex-col overflow-y-auto bg-[var(--bg)] p-[20px] pb-[max(20px,env(safe-area-inset-bottom,0px))] text-[var(--ink)] lg:top-0 lg:right-[calc(65px+env(safe-area-inset-right,0px))] lg:left-auto lg:w-[600px] lg:p-[32px]"
      >
        <div className="flex items-start justify-between gap-[16px] border-b border-black/10 pb-[20px]">
          <div>
            <h2 className="type-h3 text-[var(--ink)]">{content.ticketsPanel.heading}</h2>
            <p className="type-small mt-[8px] text-[var(--muted-light)]">
              {content.ticketsPanel.subheading}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.header.ticketsCloseAria}
            className="flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] bg-[var(--white)] text-[var(--ink)] transition-colors hover:bg-[var(--accent)]"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="mt-[24px] flex flex-col gap-[16px]">
          {content.ticketsPanel.tiers.map((tier) => {
            const isSelected = tier.id === selectedTierId;
            return (
              <article
                key={tier.id}
                data-ticket-card
                className={`relative overflow-hidden rounded-[5px] bg-[var(--white)] p-[20px] transition-colors duration-200 ${
                  isSelected ? 'ring-2 ring-[var(--ink)]' : 'border border-black/10'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute top-0 right-0 left-0 h-[4px] ${TIER_TOP_BAR[tier.gradient]}`}
                />

                <div className="flex flex-wrap items-baseline justify-between gap-[12px] pt-[4px]">
                  <div>
                    <p className="type-small text-[var(--muted-light)]">{tier.badgeText}</p>
                    <h3 className="type-h3 mt-[6px] text-[var(--ink)]">{tier.name}</h3>
                  </div>

                  <div className="text-right">
                    <p className="text-[3rem] leading-none text-[var(--ink)] tabular-nums">
                      {content.ticketsPanel.currencySymbol}
                      {tier.priceUsd.toLocaleString('en-US')}{' '}
                      <span className="text-[1.4rem] text-[var(--muted-light)]">
                        {content.ticketsPanel.currencyCode}
                      </span>
                    </p>
                    <p className="type-small mt-[6px] text-[var(--muted-light)]">
                      {tier.billingNote}
                    </p>
                  </div>
                </div>

                <p className="mt-[14px] text-[1.6rem] leading-[1.3] text-[var(--ink)]">
                  {tier.summary}
                </p>

                <ul className="mt-[14px] flex flex-col gap-[6px] border-t border-black/10 pt-[14px]">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="type-small flex items-center gap-[8px] text-[var(--ink)]"
                    >
                      <Check size={14} strokeWidth={2.5} className="shrink-0 text-[var(--ink)]" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-[18px] flex items-center justify-end">
                  <TextRollButton
                    variant={isSelected ? 'dark' : 'gray'}
                    onClick={() => setSelectedTierId(tier.id)}
                    icon={<ArrowIcon size={16} immediate />}
                    className="w-full justify-between text-[1.5rem] sm:w-auto"
                  >
                    {isSelected ? content.ticketsPanel.selectedCta : content.ticketsPanel.selectCta}
                  </TextRollButton>
                </div>
              </article>
            );
          })}
        </div>

        {selectedTier && (
          <div className="mt-[20px] rounded-[5px] bg-[var(--ink)] p-[20px] text-[var(--white)]">
            <div className="flex items-center justify-between gap-[12px]">
              <p className="type-small text-[var(--accent)]">
                {content.ticketsPanel.confirmationTitle}
              </p>
              <p className="type-small tabular-nums text-[var(--white)]">
                {selectedTier.name} · {content.ticketsPanel.currencySymbol}
                {selectedTier.priceUsd.toLocaleString('en-US')} {content.ticketsPanel.currencyCode}
              </p>
            </div>
            <p className="type-small mt-[8px] text-[var(--muted)]">
              {content.ticketsPanel.confirmationNote}
            </p>
            {(() => {
              const checkoutUrl = buildCheckoutUrl(content.ticketsPanel, selectedTier.id, locale);
              if (!checkoutUrl) return null;
              return (
                <div className="mt-[16px]">
                  <a
                    href={checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[48px] w-full items-center justify-between rounded-[5px] bg-[var(--white)] px-[20px] text-[1.5rem] text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--accent)]"
                  >
                    <span>{content.ticketsPanel.checkoutCta}</span>
                    <ArrowIcon size={16} immediate />
                  </a>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
