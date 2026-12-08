import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SiteContent } from '../content/content';
import { GradientWipe } from '../components/anim/GradientWipe';
import { ParallaxImage } from '../components/anim/ParallaxImage';
import { Reveal } from '../components/anim/Reveal';
import { SplitHeading } from '../components/anim/SplitHeading';

interface SpeakersProps {
  content: SiteContent;
}

const DESKTOP_OFFSETS = ['lg:mt-[165px]', 'lg:mt-[430px]', 'lg:mt-0'] as const;

export function Speakers({ content }: SpeakersProps) {
  const { speakers } = content;
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedSpeakerId, setExpandedSpeakerId] = useState<string | null>(null);

  const handleScroll = useCallback(() => {
    const el = carouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(speakers.items.length - 1, idx));
    setActiveIndex(clamped);
  }, [speakers.items.length]);

  useEffect(() => {
    handleScroll();
  }, [handleScroll]);

  const scrollToSlide = (targetIndex: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(speakers.items.length - 1, targetIndex));
    el.scrollTo({
      left: clamped * el.clientWidth,
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  };

  return (
    <section id="speakers" aria-label={speakers.heading} className="bg-[var(--bg)]">
      {/* Centered uppercase h2 tagline with mix-blend-mode: lighten over deep obsidian backdrop */}
      <div className="relative overflow-hidden bg-[var(--ink)] pt-[48px] pb-[88px] lg:pt-[80px] lg:pb-[140px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] opacity-55"
          style={{
            background:
              'radial-gradient(60% 80% at 50% 60%, rgba(250, 92, 166, 0.35), rgba(39, 36, 156, 0.25) 55%, rgba(20, 20, 20, 0) 100%)',
          }}
        />
        <div className="nb-grid relative z-10">
          <div className="col-span-6 text-center lg:col-span-10 lg:col-start-2">
            <SplitHeading
              as="h2"
              className="type-h2 nb-blend-lighten text-balance uppercase text-[var(--white)]"
            >
              {speakers.tagline}
            </SplitHeading>
          </div>
        </div>
      </div>

      {/* Speakers Header + Cards on #f2f2f2 */}
      <div className="pt-[64px] pb-[72px] lg:pt-[110px] lg:pb-[120px]">
        <div className="nb-grid items-end">
          <div className="col-span-6 lg:col-span-5">
            <Reveal>
              <h3 className="type-h3 text-[var(--ink)]">{speakers.heading}</h3>
            </Reveal>
          </div>
          <div className="col-span-6 lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="text-[1.8rem] leading-[1.35] text-[#444444]">{speakers.intro}</p>
            </Reveal>
          </div>
        </div>

        {/* Desktop: 3 offset 4-col cards with GradientWipe, ParallaxImage, and hover bio slide-up */}
        <div className="mt-[64px] hidden lg:block">
          <div className="nb-grid items-start">
            {speakers.items.map((speaker, index) => {
              const isExpanded = expandedSpeakerId === speaker.id;
              return (
                <article
                  key={speaker.id}
                  className={`group relative col-span-4 overflow-hidden rounded-[5px] bg-[var(--white)] focus-within:ring-2 focus-within:ring-[var(--accent)] ${
                    DESKTOP_OFFSETS[index] ?? ''
                  }`}
                >
                  <GradientWipe gradient={speaker.gradient} delay={index * 0.1}>
                    <ParallaxImage
                      src={speaker.image}
                      alt={`${speaker.name}, ${speaker.role}`}
                      width={900}
                      height={1200}
                      sizes="(min-width: 1024px) 32vw, 100vw"
                      fallbackTitle={speaker.name}
                      fallbackBadge={content.meta.fallbackBadge}
                      className="aspect-[3/4] w-full"
                    />
                  </GradientWipe>

                  {/* White caption bar: bottom 120px hidden below edge, slides up 120px -> 0 on hover/focus/tap */}
                  <div
                    className={`absolute right-0 bottom-0 left-0 z-20 bg-[var(--white)] p-[20px] transition-transform duration-[800ms] ease-[var(--ease-snap)] group-hover:translate-y-0 group-focus-within:translate-y-0 ${
                      isExpanded ? 'translate-y-0' : 'translate-y-[120px]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedSpeakerId((prev) => (prev === speaker.id ? null : speaker.id))
                      }
                      className="flex min-h-[48px] w-full cursor-pointer items-start justify-between gap-[12px] text-left"
                    >
                      <div>
                        <h4 className="text-[2.2rem] leading-[1.1] text-[var(--ink)]">
                          {speaker.name}
                        </h4>
                        <p className="type-small mt-[4px] text-[var(--muted-light)]">
                          {speaker.role}
                        </p>
                      </div>

                      <svg
                        width={20}
                        height={20}
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="mt-[2px] shrink-0 text-[var(--ink)]"
                      >
                        <path
                          d="M5 19L19 5"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="square"
                          className="[stroke-dasharray:22] [stroke-dashoffset:22] transition-[stroke-dashoffset] duration-500 ease-[var(--ease-expo-out)] group-hover:[stroke-dashoffset:0] group-focus-within:[stroke-dashoffset:0]"
                        />
                        <path
                          d="M8 5H19V16"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="square"
                          className="[stroke-dasharray:24] [stroke-dashoffset:24] transition-[stroke-dashoffset] delay-100 duration-500 ease-[var(--ease-expo-out)] group-hover:[stroke-dashoffset:0] group-focus-within:[stroke-dashoffset:0]"
                        />
                      </svg>
                    </button>

                    <div className="flex h-[120px] flex-col justify-between pt-[16px]">
                      <p className="text-[1.5rem] leading-[1.35] text-[var(--ink)]">
                        {speaker.bio}
                      </p>
                      <p className="type-small text-[var(--muted-light)]">{speaker.topic}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile: horizontal scroll-snap carousel, each card 100vw with prev/next circular buttons */}
        <div className="relative mt-[36px] w-full lg:hidden">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex w-full touch-pan-y snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {speakers.items.map((speaker, index) => (
              <article key={speaker.id} className="w-full shrink-0 snap-start px-[12px]">
                <div className="overflow-hidden rounded-[5px] bg-[var(--white)]">
                  <GradientWipe gradient={speaker.gradient} delay={index * 0.08}>
                    <ParallaxImage
                      src={speaker.image}
                      alt={`${speaker.name}, ${speaker.role}`}
                      width={900}
                      height={1200}
                      sizes="100vw"
                      fallbackTitle={speaker.name}
                      fallbackBadge={content.meta.fallbackBadge}
                      className="aspect-[3/4] w-full rounded-none"
                    />
                  </GradientWipe>

                  <div className="p-[20px]">
                    <h4 className="text-[2.2rem] leading-[1.1] text-[var(--ink)]">
                      {speaker.name}
                    </h4>
                    <p className="type-small mt-[4px] text-[var(--muted-light)]">{speaker.role}</p>
                    <p className="mt-[12px] text-[1.6rem] leading-[1.35] text-[var(--ink)]">
                      {speaker.bio}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Prev / Next circular buttons hidden at carousel ends */}
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label={speakers.prevAria}
            className={`absolute top-[36%] left-[20px] z-20 flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[var(--white)] text-[var(--ink)] transition-opacity duration-200 ${
              activeIndex === 0 ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label={speakers.nextAria}
            className={`absolute top-[36%] right-[20px] z-20 flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[var(--white)] text-[var(--ink)] transition-opacity duration-200 ${
              activeIndex >= speakers.items.length - 1
                ? 'pointer-events-none opacity-0'
                : 'opacity-100'
            }`}
          >
            <ChevronRight size={20} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
