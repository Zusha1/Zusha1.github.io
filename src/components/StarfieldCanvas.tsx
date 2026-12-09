import { useEffect, useRef } from 'react';
import type { ThemeMode } from '@/utils/theme';

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  amp: number;
  phase: number;
  speed: number;
}

interface Shooter {
  x: number;
  y: number;
  speed: number;
  length: number;
  width: number;
  alpha: number;
}

interface StarfieldCanvasProps {
  theme: ThemeMode;
}

export function StarfieldCanvas({ theme }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const DIAG = Math.SQRT1_2;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let shooters: Shooter[] = [];
    let rafId: number | null = null;
    let frame = 0;

    const spawnShooter = (preplaced: boolean): Shooter => {
      let x =
        Math.random() < 0.55
          ? width * 0.25 + Math.random() * width * 0.85
          : width + 30 + Math.random() * 50;
      let y =
        Math.random() < 0.55
          ? -30 - Math.random() * 40
          : -20 + Math.random() * height * 0.5;
      if (preplaced) {
        const offset = 90 + Math.random() * Math.min(width, height) * 0.4;
        x -= offset;
        y += offset;
      }
      return {
        x,
        y,
        speed: 2.2 + Math.random() * 1.4,
        length: 110 + Math.random() * 90,
        width: 0.7 + Math.random() * 0.45,
        alpha: 0.5 + Math.random() * 0.3,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(110, Math.max(48, Math.round((width * height) / 13000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0.75 + Math.random() * 1.15,
        baseAlpha: 0.14 + Math.random() * 0.42,
        amp: 0.06 + Math.random() * 0.14,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.015,
      }));
    };

    resize();
    shooters = [spawnShooter(true), spawnShooter(true)];

    let lastRender = 0;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (now - lastRender < 33) return;
      lastRender = now;

      ctx.clearRect(0, 0, width, height);
      frame += 1;

      const isDark = themeRef.current === 'dark';
      const starRgb = isDark ? '244,244,245' : '37,99,235';
      const alphaScale = isDark ? 1 : 0.25;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const alpha = Math.max(
          0,
          Math.min(1, (s.baseAlpha + s.amp * Math.sin(frame * s.speed + s.phase)) * alphaScale)
        );
        ctx.fillStyle = `rgba(${starRgb},${alpha.toFixed(2)})`;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }

      if (isDark) {
        for (let i = shooters.length - 1; i >= 0; i -= 1) {
          const sh = shooters[i];
          sh.x -= sh.speed * DIAG * 1.6;
          sh.y += sh.speed * DIAG * 1.6;
          if (sh.x < -sh.length - 40 || sh.y > height + sh.length + 40) {
            shooters.splice(i, 1);
            continue;
          }
          const tx = sh.x + sh.length * DIAG;
          const ty = sh.y - sh.length * DIAG;
          const grad = ctx.createLinearGradient(tx, ty, sh.x, sh.y);
          grad.addColorStop(0, 'rgba(59,130,246,0)');
          grad.addColorStop(0.6, `rgba(147,197,253,${(sh.alpha * 0.28).toFixed(2)})`);
          grad.addColorStop(1, `rgba(255,255,255,${sh.alpha.toFixed(2)})`);

          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(sh.x, sh.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = sh.width;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        if (shooters.length < 2 && Math.random() < 0.02) {
          shooters.push(spawnShooter(false));
        }
      }
    };

    rafId = requestAnimationFrame(render);

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (rafId === null) {
        lastRender = 0;
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="starfield-canvas"
      aria-hidden="true"
      className="fixed inset-0 h-full w-full pointer-events-none z-0 transition-opacity duration-300"
    />
  );
}
