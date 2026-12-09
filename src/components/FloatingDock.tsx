import { useEffect, useRef, useState } from 'react';
import { Moon, Pause, Play, SlidersHorizontal, Sun, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import type { AudioPlayerController } from '@/hooks/useAudioPlayer';
import { percentToVolume, volumeToPercent } from '@/utils/audio';
import type { ThemeMode } from '@/utils/theme';
import { VinylDisc } from './VinylDisc';

interface FloatingDockProps {
  audio: AudioPlayerController;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function FloatingDock({ audio, theme, onToggleTheme }: FloatingDockProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const volumePercent = volumeToPercent(audio.volume);

  useEffect(() => {
    if (!popoverOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopoverOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [popoverOpen]);

  return (
    <div
      ref={dockRef}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-6 z-40 flex flex-col items-end gap-2.5"
    >
      {popoverOpen && (
        <div
          id="floating-audio-popover"
          role="dialog"
          aria-label="Điều khiển nhạc nền nhanh"
          className="w-72 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/95 backdrop-blur-md p-4 shadow-xl space-y-3"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <VinylDisc coverSrc={PROFILE.soundtrack.coverSrc} isPlaying={audio.isPlaying} size="md" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 truncate">
                {PROFILE.soundtrack.title}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                {PROFILE.soundtrack.artist}
              </p>
            </div>
            <button
              type="button"
              onClick={audio.togglePlay}
              aria-pressed={audio.isPlaying}
              aria-label={audio.isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-950 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950 hover:opacity-90 transition-opacity shrink-0"
            >
              {audio.isPlaying ? (
                <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={audio.toggleMute}
              aria-label={volumePercent === 0 ? 'Bật âm thanh nhanh' : 'Tắt tiếng nhanh'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
            >
              {volumePercent === 0 ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <div className="flex-1 flex items-center py-2">
              <input
                type="range"
                min={0}
                max={100}
                value={volumePercent}
                onChange={(e) => audio.setVolume(percentToVolume(Number(e.target.value)))}
                aria-label="Thanh trượt âm lượng nhanh"
                className="audio-slider w-full"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${volumePercent}%, rgba(161,161,170,0.3) ${volumePercent}%)`,
                }}
              />
            </div>
            <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 w-9 text-right shrink-0">
              {volumePercent}%
            </span>
          </div>
        </div>
      )}

      {/* Compact 44px Control Bar — fits inside outer desktop margin without overlapping content */}
      <div className="h-11 inline-flex items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/92 dark:bg-[#111114]/92 backdrop-blur-md shadow-lg">
        <button
          type="button"
          onClick={audio.togglePlay}
          aria-pressed={audio.isPlaying}
          aria-label={audio.isPlaying ? 'Tạm dừng nhạc nền trên thanh công cụ' : 'Phát nhạc nền trên thanh công cụ'}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors shrink-0"
        >
          <VinylDisc coverSrc={PROFILE.soundtrack.coverSrc} isPlaying={audio.isPlaying} size="sm" />
        </button>

        <button
          type="button"
          onClick={() => setPopoverOpen((prev) => !prev)}
          aria-expanded={popoverOpen}
          aria-controls="floating-audio-popover"
          aria-label="Mở bảng chỉnh âm lượng"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors shrink-0"
        >
          <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
        </button>

        <span aria-hidden="true" className="w-px h-5 bg-zinc-200 dark:bg-zinc-800 mx-0.5" />

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={
            theme === 'dark'
              ? 'Chuyển sang giao diện Sáng'
              : 'Chuyển sang giao diện Tối'
          }
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors shrink-0"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
