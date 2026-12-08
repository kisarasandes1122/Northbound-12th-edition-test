import { useEffect, useRef } from 'react';
import { useDocumentVisible } from '../../hooks/useDocumentVisible';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface GenerativeCanvasProps {
  paused?: boolean;
}

export function GenerativeCanvas({ paused = false }: GenerativeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const isDocVisible = useDocumentVisible();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isInView = true;
    let width = canvas.clientWidth || 1;
    let height = canvas.clientHeight || 1;
    const startTime = performance.now();

    const syncSize = () => {
      width = canvas.clientWidth || 1;
      height = canvas.clientHeight || 1;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncSize();
            if (reducedMotion || paused) {
              drawFrame(performance.now());
            }
          })
        : null;
    resizeObserver?.observe(canvas);

    function drawFrame(now: number) {
      if (!ctx) return;
      const w = width;
      const h = height;
      const staticFrame = reducedMotion || paused;
      const t = staticFrame ? 0 : (now - startTime) * 0.00045;

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      const cols = 6;
      const rows = 4;
      for (let i = 1; i < cols; i++) {
        const x = (w / cols) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let j = 1; j < rows; j++) {
        const y = (h / rows) * j;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w * 0.52 + Math.cos(t * 1.1) * (w * 0.05);
      const cy = h * 0.48 + Math.sin(t * 0.9) * (h * 0.05);
      const baseR = Math.min(w, h) * 0.24;

      const orbs = [
        { dx: -0.38, dy: -0.22, r: 0.95, color: 'rgba(255, 61, 61, 0.34)', speed: 1.0 },
        { dx: 0.42, dy: -0.14, r: 0.88, color: 'rgba(255, 71, 204, 0.30)', speed: -1.2 },
        { dx: 0.06, dy: 0.36, r: 0.92, color: 'rgba(23, 122, 238, 0.34)', speed: 0.85 },
        { dx: -0.18, dy: 0.12, r: 0.56, color: 'rgba(237, 99, 57, 0.32)', speed: -1.4 },
      ];

      orbs.forEach((orb, idx) => {
        const ox = cx + Math.cos(t * orb.speed + idx * 1.4) * (baseR * orb.dx);
        const oy = cy + Math.sin(t * orb.speed + idx * 1.1) * (baseR * orb.dy);
        const radius = baseR * orb.r * (1 + 0.05 * Math.sin(t * 2 + idx));

        const grad = ctx.createRadialGradient(ox, oy, radius * 0.1, ox, oy, radius);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(20, 20, 20, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ox, oy, radius * 0.72, 0, Math.PI * 2);
        ctx.stroke();
      });

      const scanX = ((t * 0.25) % 1) * w;
      ctx.strokeStyle = 'rgba(0, 255, 0, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(scanX, 0);
      ctx.lineTo(scanX, h);
      ctx.stroke();

      if (!staticFrame && isInView && isDocVisible) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    const startOrStopLoop = () => {
      cancelAnimationFrame(rafId);
      if (reducedMotion || paused || !isInView || !isDocVisible) {
        drawFrame(performance.now());
        return;
      }
      rafId = requestAnimationFrame(drawFrame);
    };

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isInView = entry ? entry.isIntersecting : true;
              startOrStopLoop();
            },
            { rootMargin: '120px' }
          )
        : null;

    intersectionObserver?.observe(canvas);
    startOrStopLoop();

    return () => {
      cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [isDocVisible, paused, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
