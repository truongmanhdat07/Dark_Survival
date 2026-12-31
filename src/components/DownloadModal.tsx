import { useEffect, useRef, useState } from 'react';
import { Check, Clock, Monitor, Share2, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export function DownloadModal({ open, onClose }: DownloadModalProps) {
  const { content } = useLanguage();
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) {
      setCopied(false);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const modal = content.downloadModal;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = window.location.href;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[rgba(212,168,75,0.45)] bg-[#1A1A24] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={content.a11y.closeModalLabel}
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[rgba(212,168,75,0.2)] bg-[#121218] text-[#A6A095] transition-colors hover:border-[rgba(212,168,75,0.45)] hover:text-[#F3EFE6]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(212,168,75,0.38)] bg-[#D4A84B]/15 text-[#F2C96B]">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </div>

        <h3
          id="download-modal-title"
          className="mt-4 font-display text-2xl font-bold text-[#F3EFE6]"
        >
          {modal.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#A6A095]">
          {modal.releaseNote}
        </p>

        <dl className="mt-5 space-y-2.5 rounded-xl border border-[rgba(212,168,75,0.16)] bg-[#121218] p-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#A6A095]">{modal.platformLabel}</dt>
            <dd className="inline-flex items-center gap-1.5 font-medium text-[#F3EFE6]">
              <Monitor className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
              {modal.platformValue}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#A6A095]">{modal.statusLabel}</dt>
            <dd className="font-medium text-[#F2C96B]">{modal.statusText}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={handleShare}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors sm:w-auto ${
              copied
                ? 'border-[#4FD1C5]/60 bg-[#4FD1C5]/12 text-[#4FD1C5]'
                : 'border-[rgba(212,168,75,0.35)] bg-[#121218] text-[#F3EFE6] hover:border-[#F2C96B] hover:bg-[#1A1A24]'
            }`}
          >
            {copied ? (
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{copied ? modal.copiedLabel : modal.shareLabel}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-[#D4A84B] px-5 py-2.5 text-sm font-bold text-[#0B0A08] transition-colors hover:bg-[#F2C96B] sm:w-auto"
          >
            {modal.closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
