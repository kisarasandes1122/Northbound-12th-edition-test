import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Locale, SiteContent } from '../content/content';
import { EXPO_OUT } from '../lib/constants';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from '../components/anim/Reveal';
import { SplitHeading } from '../components/anim/SplitHeading';

gsap.registerPlugin(ScrollTrigger);

interface StatsProps {
  content: SiteContent;
  locale: Locale;
}

export function Stats({ content, locale }: StatsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  const formatNumber = (val: number) =>
    Math.round(val).toLocaleString(locale === 'fr' ? 'fr-CA' : 'en-US');

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const format = (val: number) =>
      Math.round(val).toLocaleString(locale === 'fr' ? 'fr-CA' : 'en-US');

    const ctx = gsap.context(() => {
      content.stats.rows.forEach((row, index) => {
        const el = numberRefs.current[index];
        if (!el) return;

        if (reducedMotion) {
          el.textContent = `${format(row.value)}${row.suffix}`;
          return;
        }

        const counter = { current: 0 };
        el.textContent = `0${row.suffix}`;

        gsap.to(counter, {
          current: row.value,
          duration: 1.6,
          ease: EXPO_OUT,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${format(counter.current)}${row.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [content.stats.rows, locale, reducedMotion]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      aria-label={content.stats.sectionAria}
      className="relative overflow-hidden bg-[#141414] py-[56px] text-[var(--white)] lg:py-[96px]"
      style={{ clipPath: 'inset(0)' }}
    >
      {/* Fixed multi-stop peach, pink, and blue gradient backdrop clipped cleanly to #stats */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: 'linear-gradient(135deg, #ed6339 0%, #fa5ca6 36%, #4a19d2 74%, #177aee 100%)',
        }}
      />

      <div className="relative z-10">
        {content.stats.rows.map((row, index) => (
          <div key={row.id} className="nb-grid py-[32px] lg:py-[48px]">
            {/* 1px divider with mix-blend-mode: overlay */}
            <div
              aria-hidden="true"
              className="nb-blend-overlay col-span-6 mb-[32px] h-[1px] lg:col-span-12 lg:mb-[48px]"
            />

            {/* Giant h1: number line 1, label line 2, lh .85 */}
            <div className="col-span-6 lg:col-span-8">
              <div className="type-h1 tabular-nums leading-[0.85] text-[var(--white)]">
                <span
                  ref={(el) => {
                    numberRefs.current[index] = el;
                  }}
                >
                  {formatNumber(row.value)}
                  {row.suffix}
                </span>
              </div>
              <div className="mt-[8px]">
                <SplitHeading
                  as="h2"
                  className="type-h1 leading-[0.85] text-[var(--white)] uppercase"
                >
                  {row.label}
                </SplitHeading>
              </div>
            </div>

            {/* Paragraph top-right on desktop */}
            <div className="col-span-6 flex items-start pt-[12px] lg:col-span-4 lg:justify-end lg:pt-0">
              <Reveal delay={0.1}>
                <p className="max-w-[32ch] text-[1.8rem] leading-[1.35] text-[var(--white)] lg:text-right">
                  {row.context}
                </p>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
