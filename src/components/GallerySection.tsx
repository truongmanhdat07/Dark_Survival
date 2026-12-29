import { useEffect, useState } from 'react';
import { ImageIcon, Maximize2, X } from 'lucide-react';
import { GALLERY_SLOTS, HAS_GALLERY_IMAGES, type GallerySlot } from '../config/gallery';
import { useLanguage } from '../i18n/LanguageContext';

export function GallerySection() {
  const { lang, content } = useLanguage();
  const { eyebrow, title, subtitle, placeholderLabel } = content.gallerySection;
  const [lightboxSlot, setLightboxSlot] = useState<GallerySlot | null>(null);

  useEffect(() => {
    if (!lightboxSlot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSlot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxSlot]);

  if (!HAS_GALLERY_IMAGES) return null;

  return (
    <section id="thu-vien" className="relative py-20 sm:py-28">
      <div className="gold-hairline mx-auto mb-20 h-px max-w-5xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-[#D4A84B]">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3EFE6] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A6A095] sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* 6 Visual Showcase Slots */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_SLOTS.map((slot) => {
            const slotTitle = slot.title[lang];
            const slotCaption = slot.caption[lang];
            return (
              <figure
                key={slot.id}
                className="surface-card group flex flex-col overflow-hidden rounded-xl transition-colors"
              >
                {slot.imageSrc ? (
                  <button
                    type="button"
                    onClick={() => setLightboxSlot(slot)}
                    className="relative aspect-video w-full overflow-hidden bg-[#08080C] text-left"
                    aria-label={`${content.a11y.zoomImagePrefix}: ${slotTitle}`}
                  >
                    <img
                      src={slot.imageSrc}
                      alt={slotTitle}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[rgba(212,168,75,0.45)] bg-[#08080C]/80 text-[#F2C96B]">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                ) : (
                  <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden border-b border-[rgba(212,168,75,0.14)] bg-[#0B0B11] px-5 text-center">
                    <span
                      className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[rgba(212,168,75,0.45)]"
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-[rgba(212,168,75,0.45)]"
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[rgba(212,168,75,0.45)]"
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[rgba(212,168,75,0.45)]"
                      aria-hidden="true"
                    />

                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(212,168,75,0.28)] bg-[#121218] text-[#D4A84B]">
                      <ImageIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D4A84B]/85">
                      {placeholderLabel}
                    </p>
                  </div>
                )}

                <figcaption className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F3EFE6]">
                      {slotTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A6A095] sm:text-sm">
                      {slotCaption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal (active when real imageSrc is clicked) */}
      {lightboxSlot && lightboxSlot.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxSlot.title[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxSlot(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[rgba(212,168,75,0.45)] bg-[#121218]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSlot(null)}
              aria-label={content.a11y.closeLightboxLabel}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[rgba(212,168,75,0.4)] bg-[#08080C]/85 text-[#F3EFE6] hover:bg-[#1A1A24]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxSlot.imageSrc}
              alt={lightboxSlot.title[lang]}
              className="max-h-[78vh] w-full bg-[#08080C] object-contain"
            />
            <div className="border-t border-[rgba(212,168,75,0.16)] p-4 sm:p-5">
              <h3 className="font-display text-xl font-bold text-[#F3EFE6]">
                {lightboxSlot.title[lang]}
              </h3>
              <p className="mt-1 text-sm text-[#A6A095]">{lightboxSlot.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
