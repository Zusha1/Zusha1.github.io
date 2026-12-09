import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import type { AudioPlayerController } from '@/hooks/useAudioPlayer';
import { useTypewriter } from '@/hooks/useTypewriter';
import { formatTrackTime, percentToVolume, volumeToPercent } from '@/utils/audio';
import {
  formatCodeforcesSummary,
  getCodeforcesTier,
  type CodeforcesProfile,
} from '@/utils/codeforces';
import { VinylDisc } from './VinylDisc';
import { ScrollReveal } from './ScrollReveal';

interface HeroSectionProps {
  audio: AudioPlayerController;
  cfProfile: CodeforcesProfile | null;
}

export function HeroSection({ audio, cfProfile }: HeroSectionProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const currentRole = useTypewriter(PROFILE.roles);

  const ratingValue = cfProfile ? cfProfile.rating : PROFILE.fallbackRating;
  const tier = getCodeforcesTier(ratingValue);
  const cfDisplayNumber = cfProfile ? String(cfProfile.rating) : `${PROFILE.fallbackRating}+`;
  const cfDisplayNote = cfProfile
    ? `${cfProfile.rank} · ${formatCodeforcesSummary(cfProfile)}`
    : `Codeforces @${PROFILE.codeforcesHandle} · Expert`;

  const volumePercent = volumeToPercent(audio.volume);

  return (
    <section id="hero" className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800/80">
      {/* 2-Column Editorial Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Narrative & Primary CTA */}
        <ScrollReveal className="lg:col-span-7 flex flex-col justify-between gap-7">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
              <span>Hồ sơ cá nhân</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">@{PROFILE.codeforcesHandle}</span>
            </div>

            <h1 className="text-[clamp(2.4rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
              {PROFILE.fullName}
            </h1>

            <p
              aria-live="polite"
              className="min-h-[2rem] flex items-center text-lg sm:text-xl font-medium text-blue-600 dark:text-blue-400"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span>{currentRole}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-5 ml-1 bg-blue-600 dark:bg-blue-400 animate-caret"
              />
            </p>

            {/* Elevated Editorial Bio Card for crisp text contrast over starfield */}
            <div className="max-w-[58ch] rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm px-5 py-4 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <p className="text-base sm:text-[16.5px] leading-[1.72] text-zinc-700 dark:text-zinc-300">
                {PROFILE.bio}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm sm:text-base font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Liên hệ với tôi
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#achievements"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white/95 dark:bg-[#121318]/92 text-zinc-900 dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-sm sm:text-base font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Xem thành tích
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>

        {/* Right Column: Portrait Showcase + Integrated Vinyl Soundtrack Deck */}
        <ScrollReveal delayMs={80} className="lg:col-span-5 flex flex-col gap-3.5 max-w-[440px] w-full lg:ml-auto">
          <div className="relative aspect-[5/4] w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-[#121318]">
            {avatarFailed ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950 text-zinc-100">
                <span
                  className="text-5xl font-bold tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {PROFILE.monogram}
                </span>
                <span className="text-xs text-zinc-400">{PROFILE.fullName}</span>
              </div>
            ) : (
              <img
                src={PROFILE.avatarSrc}
                alt={`Ảnh đại diện ${PROFILE.fullName}`}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="w-full h-full object-cover object-[center_35%]"
              />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
            />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-zinc-100">
              <span className="font-medium">{PROFILE.fullName}</span>
              <span className="font-mono opacity-85">{PROFILE.monogram}</span>
            </div>
          </div>

          {/* Integrated Vinyl Soundtrack Deck */}
          <div
            data-testid="hero-audio-deck"
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm p-4 flex flex-col gap-3 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
          >
            <div className="flex items-center gap-3.5">
              <VinylDisc
                coverSrc={PROFILE.soundtrack.coverSrc}
                isPlaying={audio.isPlaying}
                size="md"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 truncate">
                  {PROFILE.soundtrack.title}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {PROFILE.soundtrack.artist} · {PROFILE.soundtrack.album}
                </p>
              </div>
              <button
                type="button"
                onClick={audio.togglePlay}
                aria-pressed={audio.isPlaying}
                aria-label={audio.isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-950 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950 hover:opacity-90 transition-opacity shrink-0"
              >
                {audio.isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Slim Volume Slider & Track Duration */}
            <div className="flex items-center gap-3 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={audio.toggleMute}
                aria-label={volumePercent === 0 ? 'Bật lại âm thanh' : 'Tắt tiếng'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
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
                  aria-label="Âm lượng nhạc nền"
                  className="audio-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${volumePercent}%, rgba(161,161,170,0.3) ${volumePercent}%)`,
                  }}
                />
              </div>

              <span
                data-testid="hero-volume-pct"
                className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 w-9 text-right shrink-0"
              >
                {volumePercent}%
              </span>

              {audio.duration > 0 && (
                <span className="hidden sm:inline font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
                  {formatTrackTime(audio.currentTime)} / {formatTrackTime(audio.duration)}
                </span>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Full-Width 4-Column Proof Cards Strip Below Hero Split */}
      <ScrollReveal delayMs={120} className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm p-5 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
          <p
            className="text-2xl sm:text-[26px] font-bold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-50"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            HCB 2026
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Olympic 30/4 Miền Nam · 130+ đội Chuyên
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm p-5 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
          <p
            data-testid="hero-cf-rating"
            className={`text-2xl sm:text-[26px] font-bold tracking-tight tabular-nums ${tier.textClass}`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {cfDisplayNumber}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            {cfDisplayNote}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm p-5 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
          <p
            className="text-2xl sm:text-[26px] font-bold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-50"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            700+
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Bài toán Div.1 &amp; Div.2 đã chinh phục
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm p-5 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
          <p
            className="text-2xl sm:text-[26px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            C++20 · React
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Thuật toán tối ưu &amp; Frontend tinh gọn
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
