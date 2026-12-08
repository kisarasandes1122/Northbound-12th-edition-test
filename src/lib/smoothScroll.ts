import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, CustomEase);

if (typeof window !== 'undefined') {
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
  });
}

export const EXPO_OUT = 'expo.out';
export const SNAP_EASE = 'northbound-snap';

CustomEase.create(SNAP_EASE, '1,0,0.25,0.995');

export interface SmoothScrollController {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement) => void;
  setLocked: (locked: boolean) => void;
  refreshScrollTrigger: () => void;
  destroy: () => void;
}

let activeController: SmoothScrollController | null = null;
let refreshDebounceTimer: number | null = null;

export function scheduleScrollTriggerRefresh(delayMs = 150): void {
  if (typeof window === 'undefined') return;
  if (refreshDebounceTimer !== null) {
    window.clearTimeout(refreshDebounceTimer);
  }
  refreshDebounceTimer = window.setTimeout(() => {
    refreshDebounceTimer = null;
    ScrollTrigger.refresh();
  }, delayMs);
}

export function initSmoothScroll(reducedMotion: boolean): SmoothScrollController {
  if (activeController) {
    activeController.destroy();
    activeController = null;
  }

  if (typeof window === 'undefined') {
    return {
      lenis: null,
      scrollTo: () => {},
      setLocked: () => {},
      refreshScrollTrigger: () => {},
      destroy: () => {},
    };
  }

  let isLocked = false;
  let lastWidth = window.innerWidth;

  const setDocumentOverflow = (locked: boolean) => {
    document.documentElement.style.overflowY = locked ? 'hidden' : '';
    document.body.style.overflowY = locked ? 'hidden' : '';
  };

  const onFontsReady = () => {
    scheduleScrollTriggerRefresh(80);
  };

  if (document.fonts && typeof document.fonts.ready?.then === 'function') {
    void document.fonts.ready.then(onFontsReady);
  }

  const onWindowLoad = () => {
    scheduleScrollTriggerRefresh(80);
  };
  window.addEventListener('load', onWindowLoad, { once: true });

  const onResize = () => {
    const nextWidth = window.innerWidth;
    if (nextWidth !== lastWidth) {
      lastWidth = nextWidth;
      scheduleScrollTriggerRefresh(200);
    }
  };
  window.addEventListener('resize', onResize, { passive: true });

  if (reducedMotion) {
    const controller: SmoothScrollController = {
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
      setLocked: (locked) => {
        isLocked = locked;
        setDocumentOverflow(isLocked);
      },
      refreshScrollTrigger: () => scheduleScrollTriggerRefresh(50),
      destroy: () => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('load', onWindowLoad);
        if (refreshDebounceTimer !== null) {
          window.clearTimeout(refreshDebounceTimer);
          refreshDebounceTimer = null;
        }
        setDocumentOverflow(false);
        if (activeController === controller) {
          activeController = null;
        }
      },
    };
    activeController = controller;
    return controller;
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
    if (!document.hidden && !isLocked) {
      lenis.raf(time * 1000);
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      gsap.globalTimeline.pause();
      lenis.stop();
    } else {
      gsap.globalTimeline.resume();
      if (!isLocked) {
        lenis.start();
      }
    }
  };

  document.addEventListener('visibilitychange', onVisibilityChange);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const controller: SmoothScrollController = {
    lenis,
    scrollTo: (target) => {
      if (isLocked) {
        isLocked = false;
        setDocumentOverflow(false);
        if (!document.hidden) {
          lenis.start();
        }
      }
      lenis.scrollTo(target, { duration: 1.2 });
    },
    setLocked: (locked) => {
      isLocked = locked;
      setDocumentOverflow(locked);
      if (locked) {
        lenis.stop();
      } else if (!document.hidden) {
        lenis.start();
      }
    },
    refreshScrollTrigger: () => scheduleScrollTriggerRefresh(50),
    destroy: () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onWindowLoad);
      if (refreshDebounceTimer !== null) {
        window.clearTimeout(refreshDebounceTimer);
        refreshDebounceTimer = null;
      }
      gsap.ticker.remove(onTick);
      gsap.globalTimeline.resume();
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      setDocumentOverflow(false);
      if (activeController === controller) {
        activeController = null;
      }
    },
  };

  activeController = controller;
  return controller;
}
