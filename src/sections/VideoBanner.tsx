import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteContent } from '../content/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from '../components/anim/Reveal';
import { GenerativeCanvas } from '../components/hero/GenerativeCanvas';

gsap.registerPlugin(ScrollTrigger);

interface VideoBannerProps {
  content: SiteContent;
}

export function VideoBanner({ content }: VideoBannerProps) {
  const { videoBanner } = content;
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const media = mediaRef.current;
    if (!container || !media || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="video-banner"
      aria-label={videoBanner.headline}
      className="pb-[96px] lg:pb-[140px]"
    >
      <div className="nb-grid">
        <div
          ref={containerRef}
          className="relative col-span-6 aspect-[4/5] overflow-hidden rounded-[5px] bg-[var(--ink)] sm:aspect-[4/3] lg:col-span-12 lg:aspect-[1.86/1]"
        >
          {/* ParallaxImage-style inner motion container */}
          <div
            ref={mediaRef}
            className={`w-full will-change-transform ${
              reducedMotion ? 'relative h-full' : 'relative -top-[10%] h-[120%]'
            }`}
          >
            {!imgError && (
              <img
                src={videoBanner.image}
                alt={videoBanner.imageAlt}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                className={`h-full w-full object-cover transition-opacity duration-700 ${
                  imgLoaded ? 'opacity-85' : 'opacity-0'
                }`}
              />
            )}

            <GenerativeCanvas />
          </div>

          {/* Dark overlay rgba(37, 37, 37, 0.3) + subtle bottom contrast guard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{ backgroundColor: 'rgba(37, 37, 37, 0.3)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[55%] bg-gradient-to-t from-black/70 via-black/30 to-transparent"
          />

          {/* Top-left h3 + Bottom-left two paragraphs */}
          <div className="absolute inset-0 z-20 flex flex-col justify-between p-[24px] text-[var(--white)] lg:p-[48px]">
            <Reveal>
              <h3 className="type-h3 max-w-[26ch] text-[var(--white)] uppercase">
                {videoBanner.headline}
              </h3>
            </Reveal>

            <Reveal delay={0.12} className="flex max-w-[56ch] flex-col gap-[14px]">
              <p className="text-[1.8rem] leading-[1.3] text-[var(--white)]">
                {videoBanner.paragraphs[0]}
              </p>
              <p className="text-[1.8rem] leading-[1.3] text-[#e0e0e0]">
                {videoBanner.paragraphs[1]}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
