import { ReactNode, useLayoutEffect, useRef } from 'react';
import { EXPO_OUT } from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function Reveal({ children, className = '', delay = 0, immediate = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || immediate) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          gsap.fromTo(el, reducedMotion ? { opacity: 0 } : { y: 40, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: reducedMotion ? 0.25 : 1.2,
            delay,
            ease: EXPO_OUT,
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          });
        }, ref);
      }
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [delay, immediate, reducedMotion]);

  const immediateClass = immediate && !reducedMotion ? 'nb-reveal-immediate' : '';

  return (
    <div
      ref={ref}
      data-reveal="true"
      style={immediate && !reducedMotion && delay > 0 ? { animationDelay: `${delay}s` } : undefined}
      className={`${immediateClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
