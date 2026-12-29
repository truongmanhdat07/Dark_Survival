import { CheckCircle2, Cpu, Download, Monitor } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/release';
import { useLanguage } from '../i18n/LanguageContext';

interface SpecsAndFooterProps {
  onDownloadClick: () => void;
}

export function SpecsAndFooter({ onDownloadClick }: SpecsAndFooterProps) {
  const { content } = useLanguage();
  const { eyebrow, title, subtitle, forPlatformLabel, specs } = content.specsSection;
  const isAvailable =
    RELEASE_CONFIG.status === 'available' && Boolean(RELEASE_CONFIG.downloadUrl);

  const ctaLabel = isAvailable
    ? content.hero.primaryCtaAvailable
    : content.hero.primaryCtaComingSoon;

  return (
    <>
      {/* System Requirements Section */}
      <section id="cau-hinh" className="relative py-20 sm:py-28">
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

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {specs.map((spec, idx) => {
              const isRecommended = idx === 1;
              return (
                <article
                  key={spec.title}
                  className={`rounded-2xl border p-6 sm:p-8 ${
                    isRecommended
                      ? 'border-[rgba(212,168,75,0.45)] bg-[#121218]'
                      : 'border-[rgba(212,168,75,0.16)] bg-[#121218]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {isRecommended ? (
                        <Cpu className="h-5 w-5 text-[#F2C96B]" aria-hidden="true" />
                      ) : (
                        <Monitor className="h-5 w-5 text-[#A6A095]" aria-hidden="true" />
                      )}
                      <h3 className="font-display text-2xl font-bold text-[#F3EFE6]">
                        {spec.title}
                      </h3>
                    </div>
                    <span
                      className={`rounded-md border px-2.5 py-1 font-mono-tech text-[11px] font-medium ${
                        isRecommended
                          ? 'border-[rgba(212,168,75,0.45)] bg-[#D4A84B]/15 text-[#F2C96B]'
                          : 'border-[rgba(212,168,75,0.2)] bg-[#1A1A24] text-[#A6A095]'
                      }`}
                    >
                      {spec.badge}
                    </span>
                  </div>

                  <p className="mt-3 inline-flex items-center gap-2 text-xs text-[#4FD1C5] sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{spec.highlightNote}</span>
                  </p>

                  <dl className="mt-6 divide-y divide-[rgba(212,168,75,0.12)] border-t border-[rgba(212,168,75,0.12)]">
                    {spec.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <dt className="shrink-0 text-xs font-medium text-[#A6A095] sm:text-sm">
                          {row.label}
                        </dt>
                        <dd className="text-sm font-medium text-[#F3EFE6] sm:text-right">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>

          {/* Final Download CTA Block */}
          <div className="mt-14 overflow-hidden rounded-2xl border border-[rgba(212,168,75,0.38)] bg-gradient-to-b from-[#1A1A24] to-[#121218] px-6 py-12 text-center sm:px-12">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#D4A84B]">
              {content.finalCta.eyebrow}
            </p>
            <h3 className="mx-auto mt-3 max-w-2xl font-display text-2xl font-bold text-[#F3EFE6] sm:text-3xl">
              {content.finalCta.title}
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A6A095] sm:text-base">
              {content.finalCta.subtitle}
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3">
              {isAvailable && RELEASE_CONFIG.downloadUrl ? (
                <a
                  href={RELEASE_CONFIG.downloadUrl}
                  download
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#D4A84B] px-7 py-3.5 text-sm font-bold text-[#0B0A08] shadow-[0_0_24px_rgba(212,168,75,0.28)] transition-all hover:bg-[#F2C96B] sm:text-base"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{ctaLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onDownloadClick}
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#D4A84B] px-7 py-3.5 text-sm font-bold text-[#0B0A08] shadow-[0_0_24px_rgba(212,168,75,0.28)] transition-all hover:bg-[#F2C96B] sm:text-base"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{ctaLabel}</span>
                </button>
              )}

              <span className="text-xs text-[#A6A095]">
                {forPlatformLabel}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Angespur Footer */}
      <footer className="border-t border-[rgba(212,168,75,0.16)] bg-[#08080C] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="./assets/ui/Logo_DarkSurvival.png"
              alt="Dark Survival"
              className="h-8 w-auto object-contain opacity-90"
              loading="lazy"
            />
            <div className="h-5 w-px bg-[rgba(212,168,75,0.25)]" aria-hidden="true" />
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
