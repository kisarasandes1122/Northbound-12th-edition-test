import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteContent } from '../content/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface WordsCarouselProps {
  content: SiteContent;
}

export function WordsCarousel({ content }: WordsCarouselProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const drumRef = useRef<HTMLUListElement>(null);
  const reducedMotion = useReducedMotion();

  const words = content.wordsCarousel.words;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const drum = drumRef.current;
    if (!section || !drum || reducedMotion) return;

    const items = Array.from(drum.querySelectorAll('li'));

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const buildDrum = (radius: number) => {
        gsap.set(drum, { rotateX: 0 });
        items.forEach((item, index) => {
          gsap.set(item, {
            rotateX: -index * 120,
            z: radius,
            transformOrigin: '50% 50%',
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(drum, { rotateX: 120, ease: 'power1.inOut', duration: 1 })
          .to(drum, { rotateX: 120, duration: 0.2 })
          .to(drum, { rotateX: 240, ease: 'power1.inOut', duration: 1 });
      };

      mm.add('(min-width: 1024px)', () => {
        buildDrum(240);
      });

      mm.add('(max-width: 1023px)', () => {
        buildDrum(130);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, words]);

  if (reducedMotion) {
    return (
      <section
        id="words-carousel"
        aria-label={content.wordsCarousel.sectionAria}
        className="bg-[var(--ink)] py-[96px] text-[var(--white)]"
      >
        <ul className="flex flex-col items-center gap-[24px]">
          {words.map((word) => (
            <li
              key={word}
              className="text-[clamp(4rem,13.5vw,6rem)] leading-none tracking-[-0.03em] lg:text-[15rem]"
            >
              {word}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      id="words-carousel"
      ref={sectionRef}
      aria-label={content.wordsCarousel.sectionAria}
      className="relative h-[250svh] bg-[var(--ink)] lg:h-[400svh]"
    >
      <div
        className="nb-h-viewport sticky top-0 flex w-full items-center justify-center overflow-hidden px-[12px]"
        style={{ perspective: '70rem' }}
      >
        <ul
          ref={drumRef}
          className="relative flex h-[90px] w-full items-center justify-center lg:h-[180px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {words.map((word) => (
            <li
              key={word}
              className="absolute inset-0 flex select-none items-center justify-center whitespace-nowrap text-[clamp(4rem,13.5vw,6rem)] leading-none tracking-[-0.03em] text-[var(--white)] lg:text-[15rem]"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              {word}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
