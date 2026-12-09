import { useEffect, useState } from 'react';
import {
  CODEFORCES_CACHE_TTL_MS,
  isCacheFresh,
  parseCodeforcesUserResponse,
  type CodeforcesProfile,
} from '@/utils/codeforces';

export interface CodeforcesState {
  profile: CodeforcesProfile | null;
  status: 'idle' | 'loading' | 'live' | 'fallback';
}

export function useCodeforces(handle: string): CodeforcesState {
  const cacheKey = `cf-rating-${handle}`;

  const [state, setState] = useState<CodeforcesState>(() => {
    try {
      const raw = localStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CodeforcesProfile>;
        if (typeof parsed.rating === 'number' && typeof parsed.ts === 'number') {
          return {
            profile: {
              handle: parsed.handle || handle,
              rating: parsed.rating,
              maxRating: typeof parsed.maxRating === 'number' ? parsed.maxRating : parsed.rating,
              rank: parsed.rank || '',
              ts: parsed.ts,
            },
            status: 'live',
          };
        }
      }
    } catch {
      // Ignore corrupt cache
    }
    return { profile: null, status: 'loading' };
  });

  useEffect(() => {
    if (state.profile && isCacheFresh(state.profile.ts, Date.now(), CODEFORCES_CACHE_TTL_MS)) {
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    let active = true;

    fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active) return;
        const parsed = parseCodeforcesUserResponse(json, handle);
        if (parsed) {
          setState({ profile: parsed, status: 'live' });
          try {
            localStorage.setItem(cacheKey, JSON.stringify(parsed));
          } catch {
            // Ignore storage quota errors
          }
        } else {
          setState((prev) => ({
            profile: prev.profile,
            status: prev.profile ? 'live' : 'fallback',
          }));
        }
      })
      .catch(() => {
        if (!active) return;
        setState((prev) => ({
          profile: prev.profile,
          status: prev.profile ? 'live' : 'fallback',
        }));
      })
      .finally(() => {
        window.clearTimeout(timer);
      });

    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [cacheKey, handle]);

  return state;
}
