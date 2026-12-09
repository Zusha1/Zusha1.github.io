import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_AUDIO_VOLUME,
  clampVolume,
  computeToggleMuteVolume,
  interpolateVolume,
} from '@/utils/audio';

const MUSIC_PREF_KEY = 'portfolio-music';
const VOL_PREF_KEY = 'portfolio-volume';

export interface AudioPlayerController {
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  error: string | null;
  togglePlay: () => void;
  setVolume: (nextVol: number) => void;
  toggleMute: () => void;
  seekTo: (nextSeconds: number) => void;
}

export function useAudioPlayer(
  src: string,
  onErrorToast?: (msg: string) => void
): AudioPlayerController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const playTokenRef = useRef(0);
  const wasPlayingOnHideRef = useRef(false);

  const [volume, setVolumeState] = useState<number>(() => {
    try {
      const saved = parseFloat(localStorage.getItem(VOL_PREF_KEY) ?? '');
      if (Number.isFinite(saved)) return clampVolume(saved);
    } catch {
      // ignore
    }
    return DEFAULT_AUDIO_VOLUME;
  });

  const lastNonZeroVolRef = useRef<number>(volume > 0 ? volume : DEFAULT_AUDIO_VOLUME);
  const targetVolumeRef = useRef<number>(volume);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, from: number, to: number, ms: number, onDone?: () => void) => {
      cancelFade();
      const t0 = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - t0) / ms, 1);
        audio.volume = interpolateVolume(from, to, progress);
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };
      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = targetVolumeRef.current;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
      setError(null);
    };
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    const handleVisibility = () => {
      if (document.hidden) {
        wasPlayingOnHideRef.current = !audio.paused;
        if (wasPlayingOnHideRef.current) {
          cancelFade();
          audio.pause();
          setIsPlaying(false);
        }
      } else if (wasPlayingOnHideRef.current) {
        wasPlayingOnHideRef.current = false;
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelFade();
      document.removeEventListener('visibilitychange', handleVisibility);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, [src, cancelFade]);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    const token = ++playTokenRef.current;
    cancelFade();
    setError(null);

    try {
      audio.volume = 0;
      await audio.play();
      if (token !== playTokenRef.current) return;
      setIsPlaying(true);
      fadeVolume(audio, 0, targetVolumeRef.current, 650);
      try {
        localStorage.setItem(MUSIC_PREF_KEY, 'on');
      } catch {
        // ignore
      }
    } catch (err) {
      if (token !== playTokenRef.current) return;
      const errName = err instanceof Error ? err.name : '';
      if (errName === 'AbortError') return;
      setIsPlaying(false);
      if (errName !== 'NotAllowedError') {
        const message = 'Không thể phát tệp nhạc nền lúc này.';
        setError(message);
        onErrorToast?.(message);
      }
    }
  }, [cancelFade, fadeVolume, onErrorToast]);

  const stopPlayback = useCallback(() => {
    const audio = audioRef.current;
    const token = ++playTokenRef.current;
    cancelFade();
    setIsPlaying(false);
    try {
      localStorage.setItem(MUSIC_PREF_KEY, 'off');
    } catch {
      // ignore
    }
    if (audio && !audio.paused) {
      fadeVolume(audio, audio.volume, 0, 200, () => {
        if (token === playTokenRef.current) {
          audio.pause();
        }
      });
    }
  }, [cancelFade, fadeVolume]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stopPlayback();
    } else {
      void startPlayback();
    }
  }, [isPlaying, startPlayback, stopPlayback]);

  const setVolume = useCallback(
    (nextVol: number) => {
      cancelFade();
      const clamped = clampVolume(nextVol);
      targetVolumeRef.current = clamped;
      if (clamped > 0) {
        lastNonZeroVolRef.current = clamped;
      }
      setVolumeState(clamped);
      if (audioRef.current) {
        audioRef.current.volume = clamped;
      }
      try {
        localStorage.setItem(VOL_PREF_KEY, String(clamped));
      } catch {
        // ignore
      }
    },
    [cancelFade]
  );

  const toggleMute = useCallback(() => {
    const next = computeToggleMuteVolume(targetVolumeRef.current, lastNonZeroVolRef.current);
    setVolume(next);
  }, [setVolume]);

  const seekTo = useCallback((nextSeconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(nextSeconds)) return;
    const max = Number.isFinite(audio.duration) ? audio.duration : 0;
    const clamped = Math.max(0, Math.min(max, nextSeconds));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  return {
    isPlaying,
    volume,
    currentTime,
    duration,
    error,
    togglePlay,
    setVolume,
    toggleMute,
    seekTo,
  };
}
