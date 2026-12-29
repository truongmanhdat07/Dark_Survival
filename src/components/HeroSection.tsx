import { Compass, Download } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/release';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroSectionProps {
  onDownloadClick: () => void;
}

export function HeroSection({ onDownloadClick }: HeroSectionProps) {
  const { content } = useLanguage();
  const isAvailable =
    RELEASE_CONFIG.status === 'available' && Boolean(RELEASE_CONFIG.downloadUrl);

  const primaryLabel = isAvailable
    ? content.hero.primaryCtaAvailable
    : content.hero.primaryCtaComingSoon;

  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden"
    >
      {/* Full-bleed Key Art */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="./assets/ui/MainMenu_BG.webp"
          alt=""
          className="h-full w-full object-cover object-[center_28%]"
        />
        {/* Top & bottom dark void vignettes while keeping Jiuyou & Blood Moon clear */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,12,0.72) 0%, rgba(8,8,12,0.22) 32%, rgba(8,8,12,0.52) 66%, #08080C 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 65% at 50% 42%, rgba(8,8,12,0.12) 0%, rgba(8,8,12,0.68) 100%)',
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-end px-4 pb-10 pt-28 text-center sm:px-6 sm:pb-14 sm:pt-36 lg:px-8">
        <h1 className="sr-only">{content.hero.srOnlyTitle}</h1>
        <img
          src="./assets/ui/Logo_DarkSurvival.png"
          alt="Dark Survival"
          className="w-full max-w-[300px] drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)] sm:max-w-[430px] lg:max-w-[500px]"
        />

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F3EFE6]/92 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-lg">
          {content.hero.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
          {isAvailable && RELEASE_CONFIG.downloadUrl ? (
            <a
              href={RELEASE_CONFIG.downloadUrl}
              download
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#D4A84B] px-6 py-3.5 text-sm font-bold text-[#0B0A08] shadow-[0_0_28px_rgba(212,168,75,0.32)] transition-all hover:bg-[#F2C96B] hover:shadow-[0_0_36px_rgba(242,201,107,0.45)] sm:w-auto sm:text-base"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{primaryLabel}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onDownloadClick}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#D4A84B] px-6 py-3.5 text-sm font-bold text-[#0B0A08] shadow-[0_0_28px_rgba(212,168,75,0.32)] transition-all hover:bg-[#F2C96B] hover:shadow-[0_0_36px_rgba(242,201,107,0.45)] sm:w-auto sm:text-base"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{primaryLabel}</span>
            </button>
          )}

          <a
            href="#cot-truyen"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[rgba(212,168,75,0.45)] bg-[#121218]/85 px-6 py-3.5 text-sm font-semibold text-[#F3EFE6] transition-colors hover:border-[#F2C96B] hover:bg-[#1A1A24] sm:w-auto sm:text-base"
          >
            <Compass className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
            <span>{content.hero.secondaryCta}</span>
          </a>
        </div>
      </div>

      {/* Bottom Spec Bar */}
      <div className="relative z-10 border-t border-[rgba(212,168,75,0.16)] bg-[#08080C]/88">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[rgba(212,168,75,0.12)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {content.hero.stats.map((stat) => (
            <div key={stat.label} className="px-4 py-3.5 text-center sm:py-4">
              <p className="text-[11px] uppercase tracking-wider text-[#A6A095]">
                {stat.label}
              </p>
              <p className="mt-1 font-mono-tech text-xs font-medium text-[#F3EFE6] sm:text-sm">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
