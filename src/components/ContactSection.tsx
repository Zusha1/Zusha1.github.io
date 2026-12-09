import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, QrCode } from 'lucide-react';
import { PROFILE, SOCIAL_CHANNELS } from '@/data/profile';
import { copyTextToClipboard } from '@/utils/clipboard';
import {
  formatCodeforcesSummary,
  getCodeforcesTier,
  type CodeforcesProfile,
} from '@/utils/codeforces';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  cfProfile: CodeforcesProfile | null;
  onOpenQr: () => void;
  onNotify: (message: string) => void;
}

export function ContactSection({ cfProfile, onOpenQr, onNotify }: ContactSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string, label: string) => {
    await copyTextToClipboard(value);
    setCopiedId(id);
    onNotify(`Đã sao chép ${label}!`);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2400);
  };

  const cfRating = cfProfile ? cfProfile.rating : PROFILE.fallbackRating;
  const cfTier = getCodeforcesTier(cfRating);

  return (
    <section id="contact" className="py-16 sm:py-20 scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Editorial Summary & Quick Actions */}
        <ScrollReveal className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              03. Mạng xã hội &amp; Liên hệ
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Theo dõi hồ sơ thi đấu thuật toán, trao đổi bài toán hay kết nối hợp tác dự án web qua các kênh trực tiếp bên cạnh.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm p-5 space-y-4 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <div className="space-y-1">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Liên hệ trực tiếp qua Email
              </p>
              <p className="font-mono text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-100 break-all">
                {PROFILE.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => void handleCopy('email-direct', PROFILE.email, 'Email')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-950 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950 text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                {copiedId === 'email-direct' ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Đã sao chép
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Sao chép Email
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenQr}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                Mở mã QR
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Interactive Channel Cards */}
        <div className="lg:col-span-7 space-y-3">
          {SOCIAL_CHANNELS.map((channel, idx) => {
            const isCopied = copiedId === channel.id;

            if (channel.kind === 'link' && channel.href) {
              return (
                <ScrollReveal key={channel.id} delayMs={idx * 55}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm px-5 py-4 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] flex items-center justify-between gap-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-base font-semibold text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {channel.platform}
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 truncate">
                        {channel.isCodeforces && cfProfile ? (
                          <span>
                            @{cfProfile.handle} ·{' '}
                            <span className={`font-mono tabular-nums font-medium ${cfTier.textClass}`}>
                              {formatCodeforcesSummary(cfProfile)} ({cfProfile.rank})
                            </span>
                          </span>
                        ) : (
                          channel.handle
                        )}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:border-zinc-400 dark:group-hover:border-zinc-600 group-hover:text-zinc-950 dark:group-hover:text-zinc-50 transition-colors whitespace-nowrap shrink-0">
                      {channel.actionLabel}
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </a>
                </ScrollReveal>
              );
            }

            return (
              <ScrollReveal key={channel.id} delayMs={idx * 55}>
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm px-5 py-4 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] flex items-center justify-between gap-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {channel.platform}
                    </p>
                    <p className="font-mono text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 truncate">
                      {channel.handle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy(
                        channel.id,
                        channel.copyValue ?? channel.handle,
                        channel.platform === 'Hộp thư điện tử' ? 'Email' : channel.platform
                      )
                    }
                    aria-label={`Sao chép ${channel.platform}`}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isCopied
                        ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-50'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Đã sao chép
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {channel.actionLabel}
                      </>
                    )}
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
