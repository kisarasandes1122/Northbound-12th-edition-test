import { useLayoutEffect, useRef } from 'react';
import type SplitTypeInstance from 'split-type';
import { EXPO_OUT } from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SplitHeadingProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function SplitHeading({
  children,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    if (reducedMotion) {
      return;
    }

    let cancelled = false;
    let split: SplitTypeInstance | null = null;
    let ctx: { revert: () => void } | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let resizeTimer: number | null = null;
    let lastWidth = container.clientWidth;

    const setupSplit = (
      gsap: typeof import('gsap').default,
      SplitTypeCtor: typeof SplitTypeInstance,
      animate: boolean
    ) => {
      if (cancelled) return;
      ctx?.revert();
      split?.revert();

      split = new SplitTypeCtor(textEl, { types: 'lines,chars' });

      if (split.lines) {
        split.lines.forEach((line) => {
          line.style.overflow = 'hidden';
          line.style.perspective = '1000px';
        });
      }

      if (!animate) return;

      const chars = split.chars ?? [];
      ctx = gsap.context(() => {
        gsap.fromTo(
          chars,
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
            duration: 1.2,
            stagger: 0.02,
            delay,
            ease: EXPO_OUT,
            scrollTrigger: immediate
              ? undefined
              : {
                  trigger: container,
                  start: 'top 88%',
                  once: true,
                },
          }
        );
      }, containerRef);
    };

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('split-type')]).then(
      ([{ default: gsap }, { ScrollTrigger }, { default: SplitTypeCtor }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        setupSplit(gsap, SplitTypeCtor, true);

        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(() => {
            const nextWidth = container.clientWidth;
            if (Math.abs(nextWidth - lastWidth) < 4) return;
            lastWidth = nextWidth;
            if (resizeTimer !== null) window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => {
              setupSplit(gsap, SplitTypeCtor, false);
            }, 180);
          });
          resizeObserver.observe(container);
        }
      }
    );

    return () => {
      cancelled = true;
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeObserver?.disconnect();
      ctx?.revert();
      split?.revert();
    };
  }, [children, delay, immediate, reducedMotion]);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Tag key={children} aria-label={children} className={className}>
        <span ref={textRef} aria-hidden="true" className="block">
          {children}
        </span>
      </Tag>
    </div>
  );
}
