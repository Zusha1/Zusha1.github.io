import { useCallback, useEffect, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { shouldSkipIntro } from '@/utils/theme';

interface IntroCurtainProps {
  onComplete: () => void;
}

export function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const [skipped] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return shouldSkipIntro(window.location.search, reducedMotion);
  });

  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);
  const [mounted, setMounted] = useState(!skipped);

  const finish = useCallback(() => {
    setProgress(100);
    setOpening(true);
    onComplete();
    window.setTimeout(() => {
      setMounted(false);
    }, 680);
  }, [onComplete]);

  useEffect(() => {
    if (skipped) {
      onComplete();
      return;
    }

    let cancelled = false;
    const duration = 1550;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (cancelled) return;
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    rafId = requestAnimationFrame(tick);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelled = true;
        cancelAnimationFrame(rafId);
        finish();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKey);
    };
  }, [skipped, finish, onComplete]);

  if (!mounted) return null;

  return (
    <div
      data-testid="intro-curtain"
      role="status"
      aria-label="Đang tải hồ sơ Đinh Tiến Dũng"
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden"
    >
      <div
        className={`absolute inset-y-0 left-0 w-[50.5%] bg-[#F7F7F5] dark:bg-[#09090B] border-r border-zinc-200 dark:border-zinc-800/70 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] ${
          opening ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      <div
        className={`absolute inset-y-0 right-0 w-[50.5%] bg-[#F7F7F5] dark:bg-[#09090B] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] ${
          opening ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      <button
        type="button"
        onClick={finish}
        className={`absolute top-6 right-6 z-20 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 border border-zinc-300 dark:border-zinc-800 rounded-lg bg-white/90 dark:bg-zinc-900/90 hover:text-zinc-950 dark:hover:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all whitespace-nowrap shrink-0 ${
          opening ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        Bỏ qua
      </button>

      <div
        className={`relative z-10 flex flex-col items-center gap-4 transition-all duration-500 ${
          opening ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
        }`}
      >
        <svg viewBox="0 0 320 110" className="w-[240px] sm:w-[290px] h-auto overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="monogramGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="currentColor" />
              <stop offset="65%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <text
            x="160"
            y="84"
            textAnchor="middle"
            className="intro-stroke-text fill-none stroke-[url(#monogramGrad)] text-[84px] font-bold tracking-[4px]"
            style={{ fontFamily: 'var(--font-display)', strokeWidth: 1.75 }}
          >
            {PROFILE.monogram}
          </text>
          <text
            x="160"
            y="84"
            textAnchor="middle"
            className="intro-fill-text fill-[url(#monogramGrad)] text-[84px] font-bold tracking-[4px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {PROFILE.monogram}
          </text>
        </svg>

        <p className="text-sm font-medium tracking-[0.2em] text-zinc-600 dark:text-zinc-400">
          {PROFILE.fullName}
        </p>

        <div className="mt-1 flex flex-col items-center gap-2">
          <div className="h-[2px] w-48 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full bg-blue-600 dark:bg-blue-500 transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-500">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
