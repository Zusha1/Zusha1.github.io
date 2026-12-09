import { useState } from 'react';
import { Menu, QrCode, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';

interface NavbarProps {
  onOpenQr: () => void;
}

const NAV_ITEMS = [
  { href: '#hero', label: 'Giới thiệu' },
  { href: '#achievements', label: 'Thành tích' },
  { href: '#skills', label: 'Kỹ năng' },
  { href: '#contact', label: 'Liên hệ' },
] as const;

export function Navbar({ onOpenQr }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-[#F7F7F5]/85 dark:bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#hero"
          className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {PROFILE.brand}
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:scale-x-0 after:bg-blue-600 dark:after:bg-blue-400 after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop + mobile drawer button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenQr}
            aria-haspopup="dialog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-950 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950 text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
            Mã QR
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex md:hidden items-center justify-center w-10 h-10 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors shrink-0"
          >
            {drawerOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Điều hướng di động"
          className="md:hidden border-b border-zinc-200 dark:border-zinc-800 bg-[#F7F7F5] dark:bg-[#09090B] px-5 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="py-2.5 text-base font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
