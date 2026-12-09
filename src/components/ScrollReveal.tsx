import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  REVEAL_ROOT_MARGIN,
  REVEAL_THRESHOLD,
  getRevealStateClasses,
  shouldUseScrollReveal,
} from '@/utils/scrollReveal';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const [enabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return shouldUseScrollReveal(reduced, 'IntersectionObserver' in window);
  });

  const [visible, setVisible] = useState<boolean>(() => !enabled);

  useEffect(() => {
    if (!enabled) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i += 1) {
          setVisible(entries[i].isIntersecting);
        }
      },
      {
        threshold: REVEAL_THRESHOLD,
        rootMargin: REVEAL_ROOT_MARGIN,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div
      ref={ref}
      data-reveal-visible={visible ? 'true' : 'false'}
      style={enabled && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transform-gpu transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${getRevealStateClasses(
        visible
      )} ${className}`}
    >
      {children}
    </div>
  );
}
