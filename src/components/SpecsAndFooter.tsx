import { Download } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/release';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

interface SpecsAndFooterProps {
  onDownloadClick: () => void;
}

export function SpecsAndFooter({ onDownloadClick }: SpecsAndFooterProps) {
  const { content } = useLanguage();
  const isAvailable =
    RELEASE_CONFIG.status === 'available' && Boolean(RELEASE_CONFIG.downloadUrl);

  const ctaLabel = isAvailable
    ? content.hero.primaryCtaAvailable
    : content.hero.primaryCtaComingSoon;

  return (
    <>
      {/* Final Download CTA Section */}
      <section className="relative py-20 sm:py-24">
        <div className="gold-hairline mx-auto mb-16 h-px max-w-5xl" aria-hidden="true" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-[rgba(212,168,75,0.38)] bg-gradient-to-b from-[#1A1A24] to-[#121218] px-6 py-12 text-center shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:px-12 sm:py-14">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#D4A84B]">
                {content.finalCta.eyebrow}
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl text-balance font-display text-2xl font-bold text-[#F3EFE6] sm:text-3xl">
                {content.finalCta.title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A6A095] sm:text-base">
                {content.finalCta.subtitle}
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3">
                {isAvailable && RELEASE_CONFIG.downloadUrl ? (
                  <a
                    href={RELEASE_CONFIG.downloadUrl}
                    download
                    className="cta-shimmer inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#D4A84B] px-7 py-3.5 text-sm font-bold text-[#0B0A08] shadow-[0_0_24px_rgba(212,168,75,0.28)] transition-all hover:bg-[#F2C96B] hover:shadow-[0_0_34px_rgba(242,201,107,0.42)] active:scale-[0.98] sm:text-base"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{ctaLabel}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onDownloadClick}
                    className="cta-shimmer inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#D4A84B] px-7 py-3.5 text-sm font-bold text-[#0B0A08] shadow-[0_0_24px_rgba(212,168,75,0.28)] transition-all hover:bg-[#F2C96B] hover:shadow-[0_0_34px_rgba(242,201,107,0.42)] active:scale-[0.98] sm:text-base"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{ctaLabel}</span>
                  </button>
                )}

                <span className="text-xs text-[#A6A095]">
                  {content.finalCta.forPlatformLabel}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Angespur Footer */}
      <footer className="border-t border-[rgba(212,168,75,0.16)] bg-[#08080C] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="./assets/ui/Logo_Angespur_Emblem.png"
              alt="Angespur"
              className="h-8 w-auto object-contain"
              loading="lazy"
            />
            <img
              src="./assets/ui/Logo_DarkSurvival_Nav.png"
              alt="Dark Survival"
              className="h-5 w-auto object-contain opacity-90"
              loading="lazy"
            />
            <div className="h-4 w-px bg-[rgba(212,168,75,0.28)]" aria-hidden="true" />
            <span className="font-mono-tech text-xs text-[#A6A095]">
              {content.footer.credit}
            </span>
          </div>

          <p className="text-xs text-[#A6A095]/80">{content.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}
