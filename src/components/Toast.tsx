import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-20 z-50 flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-950 dark:bg-zinc-900 text-zinc-50 shadow-lg text-sm font-medium transition-all duration-200 ${
        message
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
      <span>{message ?? ''}</span>
    </div>
  );
}
