import { useEffect, useState } from 'react';

export function useTypewriter(phrases: readonly string[]): string {
  const [text, setText] = useState(phrases[0] ?? '');

  useEffect(() => {
    if (phrases.length <= 1) return;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setText(phrases[0]);
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = true;
    let timerId: number;

    const tick = () => {
      const current = phrases[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timerId = window.setTimeout(tick, 1800);
        } else {
          timerId = window.setTimeout(tick, 58);
        }
      } else {
        charIndex -= 1;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timerId = window.setTimeout(tick, 340);
        } else {
          timerId = window.setTimeout(tick, 32);
        }
      }
    };

    timerId = window.setTimeout(tick, 2400);
    return () => window.clearTimeout(timerId);
  }, [phrases]);

  return text;
}
