import test from 'node:test';
import assert from 'node:assert/strict';
import { getRevealStateClasses, shouldUseScrollReveal } from './scrollReveal';

test('shouldUseScrollReveal disables animation for reduced motion or missing observer', () => {
  assert.equal(shouldUseScrollReveal(false, true), true);
  assert.equal(shouldUseScrollReveal(true, true), false);
  assert.equal(shouldUseScrollReveal(false, false), false);
  assert.equal(shouldUseScrollReveal(true, false), false);
});

test('getRevealStateClasses toggles opacity and translateY cleanly', () => {
  assert.equal(getRevealStateClasses(true), 'opacity-100 translate-y-0');
  assert.match(getRevealStateClasses(false), /opacity-0/);
  assert.match(getRevealStateClasses(false), /translate-y-5/);
});
