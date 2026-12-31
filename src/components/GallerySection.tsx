import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  GALLERY_SLOTS,
  GALLERY_VIDEO,
  HAS_GALLERY_MEDIA,
  type LocalizedText,
} from '../config/gallery';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

type GallerySlide =
  | {
      kind: 'video';
      id: string;
      title: LocalizedText;
      caption: LocalizedText;
      videoSrc: string | null;
      youtubeId: string | null;
      posterSrc: string | null;
    }
  | {
      kind: 'image';
      id: string;
      title: LocalizedText;
      caption: LocalizedText;
      imageSrc: string;
    };

function getVideoPoster(posterSrc: string | null, youtubeId: string | null): string {
  if (posterSrc) return posterSrc;
  if (youtubeId) return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  return './assets/ui/MainMenu_BG.webp';
}

export function GallerySection() {
  const { lang, content } = useLanguage();
  const { eyebrow, title, subtitle } = content.gallerySection;

  const slides = useMemo<GallerySlide[]>(() => {
    const list: GallerySlide[] = [];

    if (GALLERY_VIDEO.videoSrc || GALLERY_VIDEO.youtubeId) {
      list.push({
        kind: 'video',
        id: GALLERY_VIDEO.id,
        title: GALLERY_VIDEO.title,
        caption: GALLERY_VIDEO.caption,
        videoSrc: GALLERY_VIDEO.videoSrc,
        youtubeId: GALLERY_VIDEO.youtubeId,
        posterSrc: GALLERY_VIDEO.posterSrc,
      });
    }

    for (const slot of GALLERY_SLOTS) {
      if (slot.imageSrc) {
        list.push({
          kind: 'image',
          id: slot.id,
          title: slot.title,
          caption: slot.caption,
          imageSrc: slot.imageSrc,
        });
      }
    }

    return list;
  }, []);

  const imageSlides = useMemo(
    () =>
      slides.filter(
        (slide): slide is Extract<GallerySlide, { kind: 'image' }> => slide.kind === 'image'
      ),
    [slides]
  );

  const [activeIdx, setActiveIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [youtubeActive, setYoutubeActive] = useState(false);
  const [lightboxImageIdx, setLightboxImageIdx] = useState<number | null>(null);

  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);

  // Sync video playback: pause when navigating away from video slide, play when active
  useEffect(() => {
    const activeSlide = slides[activeIdx];
    const isVideoActive = activeSlide?.kind === 'video';

    if (!isVideoActive) {
      setYoutubeActive(false);
      desktopVideoRef.current?.pause();
      mobileVideoRef.current?.pause();
      return;
    }

    if (activeSlide.videoSrc) {
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      const targetVideo = isDesktop ? desktopVideoRef.current : mobileVideoRef.current;
      const otherVideo = isDesktop ? mobileVideoRef.current : desktopVideoRef.current;
      otherVideo?.pause();
      targetVideo?.play().catch(() => {});
    }
  }, [activeIdx, slides]);

  // Lightbox keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (lightboxImageIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImageIdx(null);
      } else if (e.key === 'ArrowLeft' && imageSlides.length > 1) {
        setLightboxImageIdx((prev) =>
          prev === null ? null : (prev - 1 + imageSlides.length) % imageSlides.length
        );
      } else if (e.key === 'ArrowRight' && imageSlides.length > 1) {
        setLightboxImageIdx((prev) =>
          prev === null ? null : (prev + 1) % imageSlides.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImageIdx, imageSlides.length]);

  if (!HAS_GALLERY_MEDIA || slides.length === 0) return null;

  const safeActiveIdx = Math.min(activeIdx, slides.length - 1);
  const activeSlide = slides[safeActiveIdx];
  const hasMultiple = slides.length > 1;

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % slides.length);
  };

  const openLightboxForSlide = (slideId: string) => {
    const idx = imageSlides.findIndex((img) => img.id === slideId);
    if (idx !== -1) setLightboxImageIdx(idx);
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const cardCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIdx) {
      setActiveIdx(closestIdx);
    }
  };

  const scrollMobileTo = (index: number) => {
    setActiveIdx(index);
    const track = mobileTrackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const activeLightboxImage =
    lightboxImageIdx !== null ? imageSlides[lightboxImageIdx] ?? null : null;

  return (
    <section id="thu-vien" className="relative py-20 sm:py-28">
      <div className="gold-hairline mx-auto mb-20 h-px max-w-5xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-[#D4A84B]">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#F3EFE6] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A6A095] sm:text-base">
            {subtitle}
          </p>
        </Reveal>
      </div>

      {/* ===== MOBILE (< md): APP STORE SNAP CAROUSEL ===== */}
      <div className="mt-10 md:hidden">
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-[6%] pb-2"
        >
          {slides.map((slide, idx) => {
            const slideTitle = slide.title[lang];
            const slideCaption = slide.caption[lang];
            const isCurrent = idx === safeActiveIdx;

            return (
              <figure
                key={slide.id}
                className="surface-card flex w-[88%] shrink-0 snap-center flex-col overflow-hidden rounded-2xl"
              >
                {slide.kind === 'video' ? (
                  <div className="relative aspect-video w-full overflow-hidden bg-[#08080C]">
                    {slide.videoSrc ? (
                      <>
                        <video
                          ref={mobileVideoRef}
                          src={slide.videoSrc}
                          poster={slide.posterSrc ?? undefined}
                          autoPlay
                          loop
                          muted={isMuted}
                          playsInline
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setIsMuted((prev) => !prev)}
                          aria-label={
                            isMuted ? content.a11y.unmuteVideoLabel : content.a11y.muteVideoLabel
                          }
                          className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(212,168,75,0.45)] bg-[#08080C]/80 text-[#F2C96B] backdrop-blur-sm transition-colors hover:bg-[#1A1A24]"
                        >
                          {isMuted ? (
                            <VolumeX className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </>
                    ) : slide.youtubeId ? (
                      youtubeActive && isCurrent ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${slide.youtubeId}?autoplay=1&rel=0`}
                          title={slideTitle}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveIdx(idx);
                            setYoutubeActive(true);
                          }}
                          aria-label={`${content.a11y.playVideoLabel}: ${slideTitle}`}
                          className="group relative flex h-full w-full items-center justify-center"
                        >
                          <img
                            src={getVideoPoster(slide.posterSrc, slide.youtubeId)}
                            alt={slideTitle}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                          />
                          <div
                            className="absolute inset-0 bg-[#08080C]/45 transition-colors group-hover:bg-[#08080C]/30"
                            aria-hidden="true"
                          />
                          <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#F2C96B] bg-[#D4A84B] text-[#0B0A08] shadow-[0_0_28px_rgba(212,168,75,0.45)] transition-transform duration-200 group-hover:scale-110">
                            <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                          </span>
                        </button>
                      )
                    ) : null}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => openLightboxForSlide(slide.id)}
                    className="group relative aspect-video w-full overflow-hidden bg-[#08080C] text-left"
                    aria-label={`${content.a11y.zoomImagePrefix}: ${slideTitle}`}
                  >
                    <img
                      src={slide.imageSrc}
                      alt={slideTitle}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[rgba(212,168,75,0.45)] bg-[#08080C]/80 text-[#F2C96B]">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                )}

                <figcaption className="p-4">
                  <h3 className="font-display text-lg font-bold text-[#F3EFE6]">{slideTitle}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A6A095]">{slideCaption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Mobile Pagination Dots */}
        {hasMultiple && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {slides.map((slide, idx) => {
              const isCurrent = idx === safeActiveIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => scrollMobileTo(idx)}
                  aria-label={`${content.a11y.selectSlidePrefix}: ${slide.title[lang]}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    isCurrent
                      ? 'w-6 bg-[#F2C96B]'
                      : 'w-2 bg-[#A6A095]/35 hover:bg-[#D4A84B]/70'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* ===== DESKTOP (md+): STEAM SPOTLIGHT STAGE ===== */}
      <div className="mx-auto mt-12 hidden max-w-7xl px-6 md:block lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="relative">
            {/* Main 16:9 Spotlight Frame */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[rgba(212,168,75,0.3)] bg-[#08080C] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
              {activeSlide.kind === 'video' ? (
                activeSlide.videoSrc ? (
                  <>
                    <video
                      ref={desktopVideoRef}
                      key={activeSlide.id}
                      src={activeSlide.videoSrc}
                      poster={activeSlide.posterSrc ?? undefined}
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setIsMuted((prev) => !prev)}
                      aria-label={
                        isMuted ? content.a11y.unmuteVideoLabel : content.a11y.muteVideoLabel
                      }
                      className="absolute bottom-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(212,168,75,0.45)] bg-[#08080C]/80 text-[#F2C96B] backdrop-blur-sm transition-colors hover:border-[#F2C96B] hover:bg-[#1A1A24]"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </>
                ) : activeSlide.youtubeId ? (
                  youtubeActive ? (
                    <iframe
                      key={activeSlide.youtubeId}
                      src={`https://www.youtube-nocookie.com/embed/${activeSlide.youtubeId}?autoplay=1&rel=0`}
                      title={activeSlide.title[lang]}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setYoutubeActive(true)}
                      aria-label={`${content.a11y.playVideoLabel}: ${activeSlide.title[lang]}`}
                      className="group relative flex h-full w-full items-center justify-center"
                    >
                      <img
                        src={getVideoPoster(activeSlide.posterSrc, activeSlide.youtubeId)}
                        alt={activeSlide.title[lang]}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-[#08080C]/45 transition-colors group-hover:bg-[#08080C]/30"
                        aria-hidden="true"
                      />
                      <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#F2C96B] bg-[#D4A84B] text-[#0B0A08] shadow-[0_0_32px_rgba(212,168,75,0.5)] transition-transform duration-200 group-hover:scale-110">
                        <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                    </button>
                  )
                ) : null
              ) : (
                <button
                  type="button"
                  onClick={() => openLightboxForSlide(activeSlide.id)}
                  aria-label={`${content.a11y.zoomImagePrefix}: ${activeSlide.title[lang]}`}
                  className="group relative h-full w-full text-left"
                >
                  <img
                    key={activeSlide.id}
                    src={activeSlide.imageSrc}
                    alt={activeSlide.title[lang]}
                    className="animate-fade-scale-in h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(212,168,75,0.45)] bg-[#08080C]/80 text-[#F2C96B] transition-colors group-hover:border-[#F2C96B] group-hover:bg-[#1A1A24]">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>

            {/* Left / Right Navigation Arrows */}
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={content.a11y.prevSlideLabel}
                  className="absolute -left-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(212,168,75,0.4)] bg-[#121218]/95 text-[#F2C96B] shadow-lg transition-all hover:border-[#F2C96B] hover:bg-[#1A1A24] lg:-left-14"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={content.a11y.nextSlideLabel}
                  className="absolute -right-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(212,168,75,0.4)] bg-[#121218]/95 text-[#F2C96B] shadow-lg transition-all hover:border-[#F2C96B] hover:bg-[#1A1A24] lg:-right-14"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Active Slide Caption */}
          <div className="mt-5 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="font-display text-xl font-bold text-[#F3EFE6]">
                {activeSlide.title[lang]}
              </h3>
              <p className="mt-1 text-sm text-[#A6A095]">{activeSlide.caption[lang]}</p>
            </div>
            {hasMultiple && (
              <span className="shrink-0 font-mono-tech text-xs text-[#D4A84B]">
                {safeActiveIdx + 1} / {slides.length}
              </span>
            )}
          </div>

          {/* Thumbnail Strip */}
          {hasMultiple && (
            <div className="no-scrollbar mt-5 flex items-center justify-center gap-2.5 overflow-x-auto py-1">
              {slides.map((slide, idx) => {
                const isCurrent = idx === safeActiveIdx;
                const thumbSrc =
                  slide.kind === 'video'
                    ? getVideoPoster(slide.posterSrc, slide.youtubeId)
                    : slide.imageSrc;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`${content.a11y.selectSlidePrefix}: ${slide.title[lang]}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`group relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg border-2 bg-[#08080C] transition-all lg:w-32 ${
                      isCurrent
                        ? 'border-[#F2C96B] opacity-100 shadow-[0_0_16px_rgba(212,168,75,0.35)]'
                        : 'border-[rgba(212,168,75,0.18)] opacity-60 hover:border-[rgba(212,168,75,0.5)] hover:opacity-100'
                    }`}
                  >
                    <img
                      src={thumbSrc}
                      alt={slide.title[lang]}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    {slide.kind === 'video' && (
                      <span
                        className="absolute inset-0 flex items-center justify-center bg-[#08080C]/45"
                        aria-hidden="true"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F2C96B] bg-[#08080C]/85 text-[#F2C96B]">
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ===== FULLSCREEN LIGHTBOX (IMAGE SLIDES) ===== */}
      {activeLightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxImage.title[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4"
          onClick={() => setLightboxImageIdx(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[rgba(212,168,75,0.45)] bg-[#121218]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImageIdx(null)}
              aria-label={content.a11y.closeLightboxLabel}
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[rgba(212,168,75,0.4)] bg-[#08080C]/85 text-[#F3EFE6] hover:bg-[#1A1A24]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-[#08080C]">
              <img
                src={activeLightboxImage.imageSrc}
                alt={activeLightboxImage.title[lang]}
                className="max-h-[78vh] w-full object-contain"
              />

              {imageSlides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImageIdx((prev) =>
                        prev === null
                          ? null
                          : (prev - 1 + imageSlides.length) % imageSlides.length
                      )
                    }
                    aria-label={content.a11y.prevSlideLabel}
                    className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(212,168,75,0.45)] bg-[#08080C]/85 text-[#F2C96B] transition-colors hover:border-[#F2C96B] hover:bg-[#1A1A24]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImageIdx((prev) =>
                        prev === null ? null : (prev + 1) % imageSlides.length
                      )
                    }
                    aria-label={content.a11y.nextSlideLabel}
                    className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(212,168,75,0.45)] bg-[#08080C]/85 text-[#F2C96B] transition-colors hover:border-[#F2C96B] hover:bg-[#1A1A24]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[rgba(212,168,75,0.16)] p-4 sm:p-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F3EFE6]">
                  {activeLightboxImage.title[lang]}
                </h3>
                <p className="mt-1 text-sm text-[#A6A095]">
                  {activeLightboxImage.caption[lang]}
                </p>
              </div>
              {imageSlides.length > 1 && lightboxImageIdx !== null && (
                <span className="shrink-0 font-mono-tech text-xs text-[#D4A84B]">
                  {lightboxImageIdx + 1} / {imageSlides.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
