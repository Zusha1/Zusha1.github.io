export type CodeforcesTierId =
  | 'newbie'
  | 'pupil'
  | 'specialist'
  | 'expert'
  | 'cm'
  | 'master'
  | 'gm';

export interface CodeforcesProfile {
  handle: string;
  rating: number;
  maxRating: number;
  rank: string;
  ts: number;
}

export interface CodeforcesTier {
  id: CodeforcesTierId;
  label: string;
  textClass: string;
}

export const CODEFORCES_CACHE_TTL_MS = 30 * 60 * 1000;

export function getCodeforcesTier(rating: number): CodeforcesTier {
  if (rating < 1200) {
    return {
      id: 'newbie',
      label: 'Newbie',
      textClass: 'text-zinc-600 dark:text-zinc-400',
    };
  }
  if (rating < 1400) {
    return {
      id: 'pupil',
      label: 'Pupil',
      textClass: 'text-emerald-700 dark:text-emerald-400',
    };
  }
  if (rating < 1600) {
    return {
      id: 'specialist',
      label: 'Specialist',
      textClass: 'text-cyan-700 dark:text-cyan-400',
    };
  }
  if (rating < 1900) {
    return {
      id: 'expert',
      label: 'Expert',
      textClass: 'text-blue-700 dark:text-blue-400',
    };
  }
  if (rating < 2100) {
    return {
      id: 'cm',
      label: 'Candidate Master',
      textClass: 'text-purple-700 dark:text-purple-400',
    };
  }
  if (rating < 2400) {
    return {
      id: 'master',
      label: 'Master',
      textClass: 'text-amber-700 dark:text-amber-400',
    };
  }
  return {
    id: 'gm',
    label: 'Grandmaster',
    textClass: 'text-red-700 dark:text-red-400',
  };
}

export function formatRankLabel(rawRank: string | undefined, rating: number): string {
  if (!rawRank || !rawRank.trim()) {
    return getCodeforcesTier(rating).label;
  }
  return rawRank
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function formatCodeforcesSummary(profile: Pick<CodeforcesProfile, 'rating' | 'maxRating'>): string {
  if (profile.maxRating > profile.rating) {
    return `Rating ${profile.rating} · Max ${profile.maxRating}`;
  }
  return `Rating ${profile.rating}`;
}

export function isCacheFresh(ts: number, now: number = Date.now(), ttlMs: number = CODEFORCES_CACHE_TTL_MS): boolean {
  if (!Number.isFinite(ts) || ts <= 0) return false;
  return now - ts >= 0 && now - ts < ttlMs;
}

export function parseCodeforcesUserResponse(
  payload: unknown,
  fallbackHandle: string,
  now: number = Date.now()
): CodeforcesProfile | null {
  if (!payload || typeof payload !== 'object') return null;
  const record = payload as { status?: unknown; result?: unknown };
  if (record.status !== 'OK' || !Array.isArray(record.result) || record.result.length === 0) {
    return null;
  }
  const user = record.result[0] as Record<string, unknown>;
  if (typeof user?.rating !== 'number' || !Number.isFinite(user.rating)) {
    return null;
  }
  const rating = Math.round(user.rating);
  const maxRating =
    typeof user.maxRating === 'number' && Number.isFinite(user.maxRating)
      ? Math.round(user.maxRating)
      : rating;
  const handle =
    typeof user.handle === 'string' && user.handle.trim()
      ? user.handle.trim()
      : fallbackHandle;
  const rank = formatRankLabel(typeof user.rank === 'string' ? user.rank : undefined, rating);

  return {
    handle,
    rating,
    maxRating,
    rank,
    ts: now,
  };
}
