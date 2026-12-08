import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type CursorMode = 'default' | 'next' | 'cta';

export function Cursor() {
  const reducedMotion = useReducedMotion();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) {
      setEnabled(false);
      return;
    }

    const finePointer =
      window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(hover: hover)').matches;

    if (!finePointer) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const state = {
      x: -200,
      y: -200,
      targetX: -200,
      targetY: -200,
      scale: 0,
      targetScale: 0,
      pressed: false,
      activeMode: 'default' as CursorMode,
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('[data-cursor="next"]')) return 'next';
      if (target.closest('[data-cursor="cta"]')) return 'cta';
      return 'default';
    };

    const updateTargetScale = () => {
      if (state.activeMode === 'default') {
        state.targetScale = 0;
      } else {
        state.targetScale = state.pressed ? 0.8 : 1;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      state.targetX = e.clientX;
      state.targetY = e.clientY;
      const nextMode = resolveMode(e.target);
      if (nextMode !== state.activeMode) {
        state.activeMode = nextMode;
        setMode(nextMode);
      }
      updateTargetScale();
    };

    const onMouseDown = () => {
      state.pressed = true;
      updateTargetScale();
    };

    const onMouseUp = () => {
      state.pressed = false;
      updateTargetScale();
    };

    const onMouseLeave = () => {
      state.activeMode = 'default';
      state.targetScale = 0;
      setMode('default');
    };

    const onTouchStart = () => {
      setEnabled(false);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });

    let rafId = 0;
    const render = () => {
      state.x += (state.targetX - state.x) * 0.16;
      state.y += (state.targetY - state.y) * 0.16;
      state.scale += (state.targetScale - state.scale) * 0.2;

      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${state.x - 75}px, ${state.y - 75}px, 0) scale(${state.scale})`;
        el.style.opacity = state.scale > 0.02 ? '1' : '0';
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] flex h-[150px] w-[150px] items-center justify-center rounded-full bg-[var(--accent)] text-[var(--ink)] opacity-0 will-change-transform"
    >
      {mode === 'next' ? (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 12H20M14 6L20 12L14 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      ) : (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 19L19 5M8 5H19V16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      )}
    </div>
  );
}
