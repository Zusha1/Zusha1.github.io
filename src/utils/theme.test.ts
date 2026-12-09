import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextTheme, resolveInitialTheme, shouldSkipIntro } from './theme';

test('resolveInitialTheme defaults to dark unless light is stored', () => {
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(resolveInitialTheme('dark'), 'dark');
  assert.equal(resolveInitialTheme(null), 'dark');
  assert.equal(resolveInitialTheme('unexpected'), 'dark');
});

test('getNextTheme toggles between dark and light', () => {
  assert.equal(getNextTheme('dark'), 'light');
  assert.equal(getNextTheme('light'), 'dark');
});

test('shouldSkipIntro respects prefers-reduced-motion and autostart query parameter', () => {
  assert.equal(shouldSkipIntro('', true), true);
  assert.equal(shouldSkipIntro('?autostart=1', false), true);
  assert.equal(shouldSkipIntro('?foo=bar&autostart=1', false), true);
  assert.equal(shouldSkipIntro('?autostart=0', false), false);
  assert.equal(shouldSkipIntro('', false), false);
});
