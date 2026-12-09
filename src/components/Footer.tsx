import { PROFILE } from '@/data/profile';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-zinc-200 dark:border-zinc-800/80 py-8 pb-20 sm:pb-12">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
        <p>© 2026 {PROFILE.fullName} · {PROFILE.brand}</p>
        <div className="flex items-center gap-5">
          <a href="#hero" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Đầu trang
          </a>
          <a href="#achievements" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Thành tích
          </a>
          <a href="#skills" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Kỹ năng
          </a>
          <a href="#contact" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Liên hệ
          </a>
        </div>
      </div>
    </footer>
  );
}
