import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EXPO_OUT } from '../../lib/smoothScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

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
      const ctx = gsap.context(() => {
        gsap.fromTo(
          textEl,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.25,
            delay,
            scrollTrigger: immediate
              ? undefined
              : {
                  trigger: container,
                  start: 'top 90%',
                  once: true,
                },
          }
        );
      }, containerRef);

      return () => ctx.revert();
    }

    const split = new SplitType(textEl, { types: 'lines,chars' });

    if (split.lines) {
      split.lines.forEach((line) => {
        line.style.overflow = 'hidden';
        line.style.perspective = '1000px';
      });
    }

    const chars = split.chars ?? [];
    const ctx = gsap.context(() => {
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

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [children, delay, immediate, reducedMotion]);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Tag
        key={children}
        ref={textRef as React.RefObject<never>}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}
