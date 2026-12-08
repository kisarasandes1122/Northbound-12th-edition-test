import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, CustomEase);

export const EXPO_OUT = 'expo.out';
export const SNAP_EASE = 'northbound-snap';

CustomEase.create(SNAP_EASE, '1,0,0.25,0.995');

export interface SmoothScrollController {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement) => void;
  destroy: () => void;
}

export function initSmoothScroll(reducedMotion: boolean): SmoothScrollController {
  if (reducedMotion || typeof window === 'undefined') {
    return {
      lenis: null,
      scrollTo: (target) => {
        if (typeof target === 'string') {
          const el = document.querySelector(target);
          el?.scrollIntoView({ behavior: 'auto' });
        } else if (typeof target === 'number') {
          window.scrollTo(0, target);
        } else if (target) {
          target.scrollIntoView({ behavior: 'auto' });
        }
      },
      destroy: () => {},
    };
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    scrollTo: (target) => {
      lenis.scrollTo(target, { duration: 1.2 });
    },
    destroy: () => {
      gsap.ticker.remove(onTick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
    },
  };
}
