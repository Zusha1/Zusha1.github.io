import { useEffect, useRef } from 'react';
import { Copy, Download, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { copyTextToClipboard } from '@/utils/clipboard';

interface QrModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function QrModal({ open, onClose, onNotify }: QrModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleCopyUrl = async () => {
    await copyTextToClipboard(PROFILE.siteUrl);
    onNotify('Đã sao chép link web!');
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="qr-modal-title"
      className="m-auto w-[min(92vw,380px)] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-950 dark:text-zinc-100 p-0 shadow-2xl backdrop:bg-black/75"
    >
      <div className="p-6 flex flex-col items-center gap-5">
        <div className="w-full flex items-center justify-between gap-4">
          <div>
            <h2 id="qr-modal-title" className="text-lg font-semibold tracking-tight">
              Mã QR cá nhân
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Quét nhanh để mở hồ sơ trên điện thoại
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại mã QR"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="w-60 max-w-full aspect-square p-3 rounded-xl bg-white border border-zinc-200 dark:border-zinc-700">
          <img
            src={PROFILE.qrSrc}
            alt={`Mã QR dẫn tới ${PROFILE.siteUrl}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain rounded-lg"
          />
        </div>

        <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 text-center break-all">
          {PROFILE.siteUrl}
        </p>

        <div className="w-full grid grid-cols-2 gap-3">
          <a
            href={PROFILE.qrSrc}
            download="zusha1-qr.png"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950 text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            Tải PNG
          </a>
          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
          >
            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
            Sao chép link
          </button>
        </div>
      </div>
    </dialog>
  );
}
