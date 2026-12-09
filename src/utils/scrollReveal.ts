export const REVEAL_ROOT_MARGIN = '-28px 0px -28px 0px';
export const REVEAL_THRESHOLD = 0.04;

export function shouldUseScrollReveal(
  prefersReducedMotion: boolean,
  hasIntersectionObserver: boolean
): boolean {
  return !prefersReducedMotion && hasIntersectionObserver;
}

export function getRevealStateClasses(isVisible: boolean): string {
  return isVisible
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 translate-y-5 pointer-events-none';
}
