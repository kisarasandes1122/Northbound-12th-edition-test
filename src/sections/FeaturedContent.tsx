import { useCallback, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { FeaturedCardItem, SiteContent } from '../content/content';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { ArrowIcon } from '../components/anim/ArrowIcon';
import { GradientWipe } from '../components/anim/GradientWipe';
import { ParallaxImage } from '../components/anim/ParallaxImage';
import { Reveal } from '../components/anim/Reveal';
import { TextRollButton } from '../components/anim/TextRollButton';
import { ResponsivePicture } from '../components/common/ResponsivePicture';

interface FeaturedContentProps {
  content: SiteContent;
}

export function FeaturedContent({ content }: FeaturedContentProps) {
  const { featuredContent } = content;
  const [activeCard, setActiveCard] = useState<FeaturedCardItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const handleClose = useCallback(() => setActiveCard(null), []);

  useFocusTrap(Boolean(activeCard), modalRef, handleClose);

  return (
    <section
      id="featured-content"
      aria-label={featuredContent.sectionAria}
      className="bg-[var(--bg)] pt-[72px] pb-[56px] lg:pt-[110px] lg:pb-[88px]"
    >
      <div className="nb-grid">
        {featuredContent.cards.map((card, index) => (
          <article key={card.id} className="col-span-6 flex flex-col justify-between gap-[24px]">
            <GradientWipe gradient={card.gradient} delay={index * 0.12}>
              <ParallaxImage
                src={card.image}
                alt={card.imageAlt}
                width={1000}
                height={1000}
                sizes="(min-width: 1024px) 50vw, 100vw"
                fallbackTitle={card.title}
                fallbackBadge={content.meta.fallbackBadge}
                className="aspect-square w-full"
              />
            </GradientWipe>

            <Reveal delay={0.1} className="flex flex-1 flex-col justify-between gap-[20px]">
              <div>
                <p className="type-small text-[var(--muted-light)]">{card.kicker}</p>
                <h3 className="type-h3 mt-[8px] text-[var(--ink)]">{card.title}</h3>
                <p className="mt-[14px] max-w-[48ch] text-[1.8rem] leading-[1.35] text-[#444444]">
                  {card.summary}
                </p>
              </div>

              <div>
                <TextRollButton
                  variant="dark"
                  onClick={() => setActiveCard(card)}
                  icon={<ArrowIcon size={18} />}
                  className="text-[1.6rem]"
                >
                  {card.ctaLabel}
                </TextRollButton>
              </div>
            </Reveal>
          </article>
        ))}
      </div>

      {/* Interactive Brief / Archive Detail Modal */}
      {activeCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCard.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-[16px]"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label={featuredContent.closeAria}
            onClick={() => setActiveCard(null)}
            className="fixed inset-0 cursor-default bg-black/55"
          />
          <div
            ref={modalRef}
            tabIndex={-1}
            className="relative z-10 max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-[5px] bg-[var(--white)] p-[24px] text-[var(--ink)] lg:p-[36px]"
          >
            <div className="flex items-start justify-between gap-[16px] border-b border-black/10 pb-[18px]">
              <div>
                <p className="type-small text-[var(--muted-light)]">{activeCard.kicker}</p>
                <h3 className="type-h3 mt-[6px] text-[var(--ink)]">{activeCard.title}</h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={featuredContent.closeAria}
                className="flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:bg-[var(--accent)]"
              >
                <X size={20} strokeWidth={2} />
              </button>
            </div>

            <div className="mt-[20px] overflow-hidden rounded-[5px]">
              <ResponsivePicture
                src={activeCard.image}
                alt={activeCard.imageAlt}
                width={1000}
                height={1000}
                sizes="(min-width: 680px) 610px, 92vw"
                className="block w-full"
                imgClassName="aspect-[16/9] w-full object-cover"
              />
            </div>

            <p className="mt-[20px] text-[1.8rem] leading-[1.4] text-[var(--ink)]">
              {activeCard.summary}
            </p>

            <ul className="mt-[20px] flex flex-col gap-[12px] border-t border-black/10 pt-[20px]">
              {activeCard.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-[12px] text-[1.6rem] leading-[1.35] text-[#333333]"
                >
                  <span className="type-small tabular-nums text-[var(--muted-light)]">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
