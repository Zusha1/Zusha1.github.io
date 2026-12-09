import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_AUDIO_VOLUME,
  clampVolume,
  computeToggleMuteVolume,
  formatTrackTime,
  interpolateVolume,
  percentToVolume,
  volumeToPercent,
} from './audio';

test('clampVolume bounds values to [0, 1] and handles NaN', () => {
  assert.equal(clampVolume(-0.4), 0);
  assert.equal(clampVolume(1.5), 1);
  assert.equal(clampVolume(0.42), 0.42);
  assert.equal(clampVolume(Number.NaN), DEFAULT_AUDIO_VOLUME);
});

test('volumeToPercent and percentToVolume round-trip cleanly', () => {
  assert.equal(volumeToPercent(0.28), 28);
  assert.equal(percentToVolume(28), 0.28);
  assert.equal(percentToVolume(150), 1);
  assert.equal(percentToVolume(-10), 0);
});

test('computeToggleMuteVolume mutes to 0 and restores last non-zero volume', () => {
  assert.equal(computeToggleMuteVolume(0.5, 0.5), 0);
  assert.equal(computeToggleMuteVolume(0, 0.65), 0.65);
  assert.equal(computeToggleMuteVolume(0, 0), DEFAULT_AUDIO_VOLUME);
});

test('interpolateVolume lerps smoothly and clamps endpoints', () => {
  assert.equal(interpolateVolume(0, 0.8, 0), 0);
  assert.equal(interpolateVolume(0, 0.8, 0.5), 0.4);
  assert.equal(interpolateVolume(0, 0.8, 1), 0.8);
  assert.equal(interpolateVolume(0, 0.8, 2), 0.8);
});

test('formatTrackTime formats mm:ss accurately', () => {
  assert.equal(formatTrackTime(0), '0:00');
  assert.equal(formatTrackTime(5), '0:05');
  assert.equal(formatTrackTime(180), '3:00');
  assert.equal(formatTrackTime(185.9), '3:05');
  assert.equal(formatTrackTime(-3), '0:00');
});
