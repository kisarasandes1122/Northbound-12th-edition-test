import { KeyboardEvent, useCallback, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type DraggableType from 'gsap/Draggable';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SiteContent } from '../content/content';
import { EXPO_OUT } from '../lib/constants';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GradientWipe } from '../components/anim/GradientWipe';
import { ParallaxImage } from '../components/anim/ParallaxImage';
import { Reveal } from '../components/anim/Reveal';

interface HighlightsProps {
  content: SiteContent;
  onScrollTo: (target: string | number) => void;
}

export function Highlights({ content, onScrollTo }: HighlightsProps) {
  const { highlights } = content;
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);
  const progressThumbRef = useRef<HTMLDivElement>(null);
  const trackDragRef = useRef<DraggableType[] | null>(null);
  const thumbDragRef = useRef<DraggableType[] | null>(null);

  const [activeCard, setActiveCard] = useState(0);
  const [expandedHighlightId, setExpandedHighlightId] = useState<string | null>(null);
  const [maxTravel, setMaxTravel] = useState(0);
  const reducedMotion = useReducedMotion();

  const updateActiveFromProgress = useCallback(
    (progress: number) => {
      const idx = Math.round(Math.max(0, Math.min(1, progress)) * (highlights.cards.length - 1));
      setActiveCard(idx);
    },
    [highlights.cards.length]
  );

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const pTrack = progressTrackRef.current;
    const pThumb = progressThumbRef.current;
    if (!viewport || !track || !pTrack || !pThumb) return;

    const getBounds = () => {
      const trackMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const thumbMax = Math.max(0, pTrack.clientWidth - pThumb.clientWidth);
      return { trackMax, thumbMax };
    };

    const syncThumbFromTrack = () => {
      const { trackMax, thumbMax } = getBounds();
      if (trackMax <= 0) return;
      const currentX = Number(gsap.getProperty(track, 'x')) || 0;
      const progress = Math.max(0, Math.min(1, -currentX / trackMax));
      gsap.set(pThumb, { x: progress * thumbMax });
      updateActiveFromProgress(progress);
    };

    const syncTrackFromThumb = () => {
      const { trackMax, thumbMax } = getBounds();
      if (thumbMax <= 0) return;
      const thumbX = Number(gsap.getProperty(pThumb, 'x')) || 0;
      const progress = Math.max(0, Math.min(1, thumbX / thumbMax));
      gsap.set(track, { x: -progress * trackMax });
      updateActiveFromProgress(progress);
    };

    let cancelled = false;
    let observer: ResizeObserver | null = null;
    let ctx: gsap.Context | null = null;

    void import('gsap/Draggable').then(({ Draggable }) => {
      if (cancelled) return;
      gsap.registerPlugin(Draggable);

      ctx = gsap.context(() => {
        const setupDraggables = () => {
          trackDragRef.current?.forEach((d) => d.kill());
          thumbDragRef.current?.forEach((d) => d.kill());

          const { trackMax, thumbMax } = getBounds();
          setMaxTravel(trackMax);

          gsap.set(track, { x: 0 });
          gsap.set(pThumb, { x: 0 });
          setActiveCard(0);

          trackDragRef.current = Draggable.create(track, {
            type: 'x',
            bounds: { minX: -trackMax, maxX: 0 },
            edgeResistance: 0.72,
            allowNativeTouchScrolling: true,
            dragClickables: true,
            onDrag: syncThumbFromTrack,
          });

          thumbDragRef.current = Draggable.create(pThumb, {
            type: 'x',
            bounds: { minX: 0, maxX: thumbMax },
            onDrag: syncTrackFromThumb,
          });
        };

        setupDraggables();

        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(() => {
            setupDraggables();
          });
          observer.observe(viewport);
          observer.observe(pTrack);
        }
      }, sectionRef);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      trackDragRef.current?.forEach((d) => d.kill());
      thumbDragRef.current?.forEach((d) => d.kill());
      trackDragRef.current = null;
      thumbDragRef.current = null;
      gsap.killTweensOf([track, pThumb]);
      ctx?.revert();
    };
  }, [highlights.cards.length, updateActiveFromProgress]);

  const goToIndex = (targetIndex: number) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const pTrack = progressTrackRef.current;
    const pThumb = progressThumbRef.current;
    if (!viewport || !track || !pTrack || !pThumb) return;

    const nextIndex = Math.max(0, Math.min(highlights.cards.length - 1, targetIndex));
    const trackMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const thumbMax = Math.max(0, pTrack.clientWidth - pThumb.clientWidth);
    const progress = highlights.cards.length > 1 ? nextIndex / (highlights.cards.length - 1) : 0;

    setActiveCard(nextIndex);

    if (reducedMotion) {
      gsap.set(track, { x: -progress * trackMax });
      gsap.set(pThumb, { x: progress * thumbMax });
      return;
    }

    gsap.killTweensOf([track, pThumb]);
    gsap.to(track, {
      x: -progress * trackMax,
      duration: 0.75,
      ease: EXPO_OUT,
    });
    gsap.to(pThumb, {
      x: progress * thumbMax,
      duration: 0.75,
      ease: EXPO_OUT,
    });
  };

  const slideByStep = (direction: -1 | 1) => {
    goToIndex(activeCard + direction);
  };

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      goToIndex(activeCard + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      goToIndex(activeCard - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToIndex(highlights.cards.length - 1);
    }
  };

  return (
    <section
      id="highlights"
      ref={sectionRef}
      aria-label={highlights.heading}
      aria-roledescription={highlights.carouselRoleDescription}
      className="overflow-hidden border-t border-black/10 bg-[var(--bg)] pt-[72px] pb-[88px] lg:pt-[110px] lg:pb-[120px]"
    >
      {/* Header Row: h3 "Highlights" + "(See all)" + Desktop Top-Right Arrows */}
      <div className="nb-grid items-center">
        <div className="col-span-6 flex items-baseline gap-[16px] lg:col-span-8">
          <Reveal className="flex items-baseline gap-[16px]">
            <h3 className="type-h3 text-[var(--ink)]">{highlights.heading}</h3>
            <a
              href={highlights.seeAllHref}
              onClick={(e) => {
                e.preventDefault();
                onScrollTo(highlights.seeAllHref);
              }}
              className="group relative text-[1.8rem] text-[var(--muted-light)] transition-colors duration-200 hover:text-[var(--ink)]"
            >
              <span>{highlights.seeAllLabel}</span>
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-[-2px] left-0 h-[1px] origin-left scale-x-0 bg-[var(--ink)] transition-transform duration-300 ease-[var(--ease-expo-out)] group-hover:scale-x-100"
              />
            </a>
          </Reveal>
        </div>

        <div className="col-span-6 flex items-center justify-end gap-[10px] lg:col-span-4">
          <button
            type="button"
            onClick={() => slideByStep(-1)}
            disabled={activeCard === 0 || maxTravel === 0}
            aria-label={highlights.prevAria}
            className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-black/15 bg-[var(--white)] text-[var(--ink)] transition-colors hover:bg-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={() => slideByStep(1)}
            disabled={activeCard >= highlights.cards.length - 1 || maxTravel === 0}
            aria-label={highlights.nextAria}
            className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-black/15 bg-[var(--white)] text-[var(--ink)] transition-colors hover:bg-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight size={20} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Draggable Slider */}
      <div className="mt-[36px] px-[12px] lg:mt-[48px]">
        <div ref={viewportRef} data-cursor="next" className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex touch-pan-y cursor-grab gap-[12px] select-none active:cursor-grabbing lg:gap-[24px]"
          >
            {highlights.cards.map((card, index) => {
              const isExpanded = expandedHighlightId === card.id;
              return (
                <article
                  key={card.id}
                  className="group relative w-full shrink-0 overflow-hidden rounded-[5px] bg-[var(--white)] focus-within:ring-2 focus-within:ring-[var(--accent)] lg:w-[calc(33.333vw-21px)] lg:pb-[100px]"
                >
                  <GradientWipe gradient={card.gradient} delay={index * 0.15}>
                    <ParallaxImage
                      src={card.image}
                      alt={card.imageAlt}
                      width={900}
                      height={1044}
                      sizes="(min-width: 1024px) 34vw, 100vw"
                      fallbackTitle={card.title}
                      fallbackBadge={content.meta.fallbackBadge}
                      className="aspect-[1/1.16] w-full rounded-none"
                    />
                  </GradientWipe>

                  {/* White Content Panel: sits below image, translates up (-100% + 100px) on desktop hover/focus/click */}
                  <div
                    className={`bg-[var(--white)] p-[20px] lg:absolute lg:top-[calc(100%-100px)] lg:right-0 lg:left-0 lg:z-20 lg:transition-transform lg:duration-700 lg:ease-[var(--ease-snap)] lg:group-hover:translate-y-[calc(-100%+100px)] lg:group-focus-within:translate-y-[calc(-100%+100px)] ${
                      isExpanded ? 'lg:translate-y-[calc(-100%+100px)]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedHighlightId((prev) => (prev === card.id ? null : card.id))
                      }
                      className="flex w-full cursor-pointer items-start justify-between gap-[12px] text-left lg:min-h-[60px]"
                    >
                      <div>
                        <p className="type-small text-[var(--muted-light)]">{card.kicker}</p>
                        <h4 className="mt-[4px] text-[2.2rem] leading-[1.1] text-[var(--ink)]">
                          {card.title}
                        </h4>
                      </div>

                      <svg
                        width={20}
                        height={20}
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="mt-[2px] hidden shrink-0 text-[var(--ink)] lg:block"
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

                    <p className="mt-[14px] text-[1.6rem] leading-[1.35] text-[var(--ink)] lg:mt-[18px]">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* 2px Progress Bar with Synced & Draggable 280px Dark Indicator */}
        <div className="mt-[32px] py-[10px]">
          <div
            ref={progressTrackRef}
            className="relative h-[2px] w-full"
            style={{ backgroundColor: 'rgba(153, 153, 153, 0.25)' }}
          >
            <div
              ref={progressThumbRef}
              role="slider"
              aria-label={highlights.progressSliderAria}
              aria-valuemin={1}
              aria-valuemax={highlights.cards.length}
              aria-valuenow={activeCard + 1}
              aria-valuetext={highlights.cards[activeCard]?.title}
              tabIndex={0}
              onKeyDown={handleSliderKeyDown}
              className="absolute top-[-3px] left-0 h-[8px] w-[110px] cursor-grab rounded-[2px] bg-[var(--ink)] active:cursor-grabbing lg:w-[280px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
