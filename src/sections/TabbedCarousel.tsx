import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Locale, SiteContent } from '../content/content';
import { EXPO_OUT } from '../lib/smoothScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GradientWipe } from '../components/anim/GradientWipe';

gsap.registerPlugin(ScrollTrigger);

interface TabbedCarouselProps {
  content: SiteContent;
  locale: Locale;
  onScrollTo: (target: string | number) => void;
}

export function TabbedCarousel({
  content,
  locale,
  onScrollTo,
}: TabbedCarouselProps) {
  const { tabbedCarousel } = content;
  const tracks = tabbedCarousel.tracks;
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeTrack = tracks[activeIndex] ?? tracks[0];

  // Desktop 300vh scroll progress advances the active tab
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const nextIndex = Math.min(
              tracks.length - 1,
              Math.max(0, Math.floor(self.progress * tracks.length))
            );
            setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, tracks.length]);

  // Title line rotation on tab change (previous title unmounts immediately via key)
  useLayoutEffect(() => {
    const titleEl = titleRef.current;
    if (!titleEl) return;

    if (reducedMotion) {
      const ctx = gsap.context(() => {
        gsap.fromTo(titleEl, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      });
      return () => ctx.revert();
    }

    const split = new SplitType(titleEl, { types: 'lines' });
    const lines = split.lines ?? [];
    lines.forEach((line) => {
      line.style.overflow = 'hidden';
      line.style.perspective = '1000px';
    });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        {
          y: 100,
          rotateX: -90,
          opacity: 0,
          transformOrigin: '50% 100%',
        },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: EXPO_OUT,
        }
      );
    });

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [activeTrack.id, locale, reducedMotion]);

  const handleTabClick = (index: number) => {
    setActiveIndex(index);
    const section = sectionRef.current;
    if (!section || reducedMotion || window.innerWidth < 1024) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const maxTravel = Math.max(0, section.offsetHeight - window.innerHeight);
    const targetProgress = (index + 0.15) / tracks.length;
    onScrollTo(sectionTop + targetProgress * maxTravel);
  };

  return (
    <section
      id="tabbed-carousel"
      ref={sectionRef}
      aria-label="Summit formats"
      className={`relative bg-[var(--bg)] ${
        reducedMotion ? 'py-[64px] lg:py-[110px]' : 'py-[64px] lg:h-[300vh] lg:py-0'
      }`}
    >
      <div
        className={`${
          reducedMotion
            ? ''
            : 'lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-[36px]'
        }`}
      >
        {/* Sticky 4-Tab Nav (Desktop) */}
        <div className="nb-grid hidden lg:grid">
          <nav
            aria-label="Format tabs"
            className="col-span-12 flex items-center gap-[36px] border-b border-black/10 pb-[14px]"
          >
            {tracks.map((track, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleTabClick(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative cursor-pointer pb-[10px] text-[1.8rem] whitespace-nowrap transition-colors duration-200 ${
                    isActive ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{track.tabLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--ink)] transition-transform duration-500 ease-[var(--ease-expo-out)] ${
                      isActive ? 'origin-left scale-x-100' : 'origin-right scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Giant Uppercase h2 (13.3vw mobile / 10vw desktop, lh .8) */}
        <div className="nb-grid lg:mt-[12px]">
          <div className="col-span-6 overflow-hidden lg:col-span-12">
            <h2
              key={`${activeTrack.id}-${locale}`}
              ref={titleRef}
              className="text-[13.3vw] leading-[0.8] font-medium tracking-[-0.03em] text-[var(--ink)] uppercase lg:text-[10vw]"
            >
              {activeTrack.title}
            </h2>
          </div>
        </div>

        {/* Media + Copy Split */}
        <div className="nb-grid mt-[28px] items-stretch lg:mt-[20px]">
          {/* Left: large 1:1.12 image with orange GradientWipe */}
          <div className="col-span-6 lg:col-span-5">
            <GradientWipe gradient="orange" className="w-full">
              <div className="relative aspect-[1/1.12] max-h-[54vh] w-full overflow-hidden rounded-[5px] bg-[var(--ink)]">
                {tracks.map((track, idx) => (
                  <img
                    key={track.id}
                    src={track.image}
                    alt={track.imageAlt}
                    width={900}
                    height={1008}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-[var(--ease-expo-out)] ${
                      idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                  />
                ))}
              </div>
            </GradientWipe>
          </div>

          {/* Right: paragraph + smaller pink-wiped image */}
          <div className="col-span-6 flex flex-col justify-between gap-[24px] lg:col-span-5 lg:col-start-8">
            <div className="min-h-[84px]">
              <p
                key={`${activeTrack.id}-desc-${locale}`}
                className="text-[1.8rem] leading-[1.35] text-[var(--ink)]"
              >
                {activeTrack.description}
              </p>
            </div>

            <div className="hidden lg:block">
              <GradientWipe gradient="pink" className="w-full max-w-[360px]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[5px] bg-[var(--ink)]">
                  {tracks.map((track, idx) => (
                    <img
                      key={`${track.id}-secondary`}
                      src={track.secondaryImage}
                      alt={track.secondaryImageAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-[var(--ease-expo-out)] ${
                        idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
                      }`}
                    />
                  ))}
                </div>
              </GradientWipe>
            </div>

            {/* Mobile prev/next controls */}
            <div className="flex items-center justify-between pt-[8px] lg:hidden">
              <span className="type-small tabular-nums text-[var(--muted)]">
                0{activeIndex + 1} / 0{tracks.length}
              </span>
              <div className="flex items-center gap-[10px]">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  aria-label={tabbedCarousel.prevAria}
                  className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-black/15 bg-[var(--white)] text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft size={20} strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => Math.min(tracks.length - 1, prev + 1))
                  }
                  disabled={activeIndex === tracks.length - 1}
                  aria-label={tabbedCarousel.nextAria}
                  className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-black/15 bg-[var(--white)] text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight size={20} strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
