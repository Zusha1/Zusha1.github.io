import { useState } from 'react';

interface VinylDiscProps {
  coverSrc: string;
  isPlaying: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: { outer: 'w-7 h-7', label: 'w-3.5 h-3.5', hole: 'w-1 h-1' },
  md: { outer: 'w-12 h-12', label: 'w-6 h-6', hole: 'w-1.5 h-1.5' },
  lg: { outer: 'w-14 h-14', label: 'w-7 h-7', hole: 'w-2 h-2' },
} as const;

export function VinylDisc({ coverSrc, isPlaying, size = 'md' }: VinylDiscProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const dims = SIZE_CLASSES[size];

  return (
    <span
      aria-hidden="true"
      className={`relative grid place-items-center rounded-full shrink-0 border border-zinc-900/20 dark:border-white/15 shadow-sm animate-vinyl ${dims.outer}`}
      style={{
        animationPlayState: isPlaying ? 'running' : 'paused',
        background:
          'conic-gradient(from 25deg, rgba(255,255,255,0.14) 0deg, transparent 48deg, transparent 180deg, rgba(255,255,255,0.12) 210deg, transparent 255deg), repeating-radial-gradient(circle at center, #0e0f13 0px, #0e0f13 2px, #232632 2.7px, #0e0f13 3.7px)',
      }}
    >
      <span
        className={`relative grid place-items-center rounded-full overflow-hidden border border-white/20 bg-gradient-to-br from-amber-500 to-orange-700 ${dims.label}`}
      >
        {!imgFailed && (
          <img
            src={coverSrc}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <span
          className={`relative z-10 rounded-full bg-zinc-950 border border-white/40 ${dims.hole}`}
        />
      </span>
    </span>
  );
}
