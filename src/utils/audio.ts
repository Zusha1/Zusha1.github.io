export const DEFAULT_AUDIO_VOLUME = 0.28;

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_AUDIO_VOLUME;
  return Math.max(0, Math.min(1, value));
}

export function volumeToPercent(volume: number): number {
  return Math.round(clampVolume(volume) * 100);
}

export function percentToVolume(percent: number): number {
  if (!Number.isFinite(percent)) return DEFAULT_AUDIO_VOLUME;
  return clampVolume(percent / 100);
}

export function computeToggleMuteVolume(
  currentVolume: number,
  lastNonZeroVolume: number
): number {
  const safeCurrent = clampVolume(currentVolume);
  if (safeCurrent > 0) return 0;
  const safeRestored = clampVolume(lastNonZeroVolume);
  return safeRestored > 0 ? safeRestored : DEFAULT_AUDIO_VOLUME;
}

export function interpolateVolume(from: number, to: number, progress: number): number {
  const t = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 1));
  return clampVolume(from + (to - from) * t);
}

export function formatTrackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
