import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CODEFORCES_CACHE_TTL_MS,
  formatCodeforcesSummary,
  formatRankLabel,
  getCodeforcesTier,
  isCacheFresh,
  parseCodeforcesUserResponse,
} from './codeforces';

test('getCodeforcesTier maps boundary ratings accurately', () => {
  assert.equal(getCodeforcesTier(1199).id, 'newbie');
  assert.equal(getCodeforcesTier(1200).id, 'pupil');
  assert.equal(getCodeforcesTier(1400).id, 'specialist');
  assert.equal(getCodeforcesTier(1600).id, 'expert');
  assert.equal(getCodeforcesTier(1899).id, 'expert');
  assert.equal(getCodeforcesTier(1900).id, 'cm');
  assert.equal(getCodeforcesTier(2100).id, 'master');
  assert.equal(getCodeforcesTier(2400).id, 'gm');
});

test('formatRankLabel capitalizes API rank strings and falls back to tier', () => {
  assert.equal(formatRankLabel('candidate master', 1950), 'Candidate Master');
  assert.equal(formatRankLabel('', 1820), 'Expert');
  assert.equal(formatRankLabel(undefined, 2150), 'Master');
});

test('formatCodeforcesSummary includes max rating only when higher than current', () => {
  assert.equal(formatCodeforcesSummary({ rating: 1812, maxRating: 1924 }), 'Rating 1812 · Max 1924');
  assert.equal(formatCodeforcesSummary({ rating: 1924, maxRating: 1924 }), 'Rating 1924');
});

test('isCacheFresh honors TTL boundaries', () => {
  const now = 1_700_000_000_000;
  assert.equal(isCacheFresh(now - CODEFORCES_CACHE_TTL_MS + 1, now), true);
  assert.equal(isCacheFresh(now - CODEFORCES_CACHE_TTL_MS, now), false);
  assert.equal(isCacheFresh(now + 1000, now), false);
  assert.equal(isCacheFresh(0, now), false);
});

test('parseCodeforcesUserResponse extracts valid profile and rejects malformed payloads', () => {
  const now = 1_700_000_000_000;
  const parsed = parseCodeforcesUserResponse(
    {
      status: 'OK',
      result: [{ handle: 'Zusha', rating: 1842, maxRating: 1915, rank: 'expert' }],
    },
    'Zusha',
    now
  );
  assert.deepEqual(parsed, {
    handle: 'Zusha',
    rating: 1842,
    maxRating: 1915,
    rank: 'Expert',
    ts: now,
  });

  assert.equal(parseCodeforcesUserResponse({ status: 'FAILED' }, 'Zusha', now), null);
  assert.equal(parseCodeforcesUserResponse({ status: 'OK', result: [{}] }, 'Zusha', now), null);
  assert.equal(parseCodeforcesUserResponse(null, 'Zusha', now), null);
});
