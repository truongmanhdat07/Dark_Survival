import type { CSSProperties } from 'react';
import { Compass, Download } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/release';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroSectionProps {
  onDownloadClick: () => void;
}

const EMBERS = [
  { left: '2%', size: 3, duration: '11.4s', delay: '-0.8s', midDrift: '-12px', drift: '18px', height: '-104vh', color: '#F2C96B' },
  { left: '5%', size: 4, duration: '9.6s', delay: '-5.2s', midDrift: '14px', drift: '-20px', height: '-112vh', color: '#EA580C' },
  { left: '8%', size: 2, duration: '13.2s', delay: '-9.4s', midDrift: '-10px', drift: '15px', height: '-96vh', color: '#C8282E' },
  { left: '12%', size: 5, duration: '8.8s', delay: '-2.6s', midDrift: '16px', drift: '-14px', height: '-116vh', color: '#D4A84B' },
  { left: '15%', size: 3, duration: '12.1s', delay: '-7.1s', midDrift: '-15px', drift: '22px', height: '-102vh', color: '#EA580C' },
  { left: '19%', size: 4, duration: '10.3s', delay: '-3.9s', midDrift: '12px', drift: '-18px', height: '-110vh', color: '#C8282E' },
  { left: '22%', size: 2, duration: '14.0s', delay: '-11.2s', midDrift: '-8px', drift: '14px', height: '-94vh', color: '#F2C96B' },
  { left: '26%', size: 3, duration: '9.2s', delay: '-1.5s', midDrift: '15px', drift: '-22px', height: '-115vh', color: '#EA580C' },
  { left: '29%', size: 4, duration: '11.8s', delay: '-6.4s', midDrift: '-16px', drift: '20px', height: '-106vh', color: '#D4A84B' },
  { left: '33%', size: 5, duration: '8.4s', delay: '-4.3s', midDrift: '10px', drift: '-16px', height: '-118vh', color: '#C8282E' },
  { left: '36%', size: 2, duration: '13.6s', delay: '-10.1s', midDrift: '-12px', drift: '16px', height: '-98vh', color: '#F2C96B' },
  { left: '40%', size: 3, duration: '10.7s', delay: '-2.1s', midDrift: '14px', drift: '-12px', height: '-112vh', color: '#EA580C' },
  { left: '43%', size: 4, duration: '9.4s', delay: '-7.8s', midDrift: '-14px', drift: '24px', height: '-108vh', color: '#C8282E' },
  { left: '47%', size: 3, duration: '12.5s', delay: '-5.6s', midDrift: '11px', drift: '-19px', height: '-100vh', color: '#D4A84B' },
  { left: '50%', size: 5, duration: '8.2s', delay: '-0.5s', midDrift: '-12px', drift: '18px', height: '-116vh', color: '#F2C96B' },
  { left: '53%', size: 2, duration: '14.5s', delay: '-12.0s', midDrift: '13px', drift: '-15px', height: '-92vh', color: '#EA580C' },
  { left: '57%', size: 4, duration: '9.9s', delay: '-3.2s', midDrift: '-16px', drift: '21px', height: '-114vh', color: '#C8282E' },
  { left: '60%', size: 3, duration: '11.6s', delay: '-8.5s', midDrift: '12px', drift: '-17px', height: '-104vh', color: '#F2C96B' },
  { left: '64%', size: 4, duration: '10.1s', delay: '-1.9s', midDrift: '-10px', drift: '19px', height: '-110vh', color: '#EA580C' },
  { left: '67%', size: 2, duration: '13.4s', delay: '-9.8s', midDrift: '15px', drift: '-14px', height: '-96vh', color: '#D4A84B' },
  { left: '71%', size: 5, duration: '8.6s', delay: '-4.7s', midDrift: '-14px', drift: '22px', height: '-118vh', color: '#C8282E' },
  { left: '74%', size: 3, duration: '12.2s', delay: '-6.9s', midDrift: '10px', drift: '-20px', height: '-106vh', color: '#F2C96B' },
  { left: '78%', size: 4, duration: '9.5s', delay: '-2.8s', midDrift: '-13px', drift: '16px', height: '-112vh', color: '#EA580C' },
  { left: '81%', size: 2, duration: '13.8s', delay: '-11.5s', midDrift: '14px', drift: '-18px', height: '-94vh', color: '#C8282E' },
  { left: '84%', size: 3, duration: '10.8s', delay: '-5.0s', midDrift: '-11px', drift: '20px', height: '-108vh', color: '#D4A84B' },
  { left: '87%', size: 5, duration: '8.9s', delay: '-1.1s', midDrift: '16px', drift: '-15px', height: '-115vh', color: '#F2C96B' },
  { left: '90%', size: 3, duration: '12.7s', delay: '-8.2s', midDrift: '-15px', drift: '17px', height: '-102vh', color: '#EA580C' },
  { left: '93%', size: 4, duration: '9.8s', delay: '-3.6s', midDrift: '12px', drift: '-22px', height: '-110vh', color: '#C8282E' },
  { left: '95%', size: 2, duration: '14.2s', delay: '-10.6s', midDrift: '-9px', drift: '14px', height: '-96vh', color: '#D4A84B' },
  { left: '98%', size: 3, duration: '11.1s', delay: '-6.1s', midDrift: '13px', drift: '-16px', height: '-105vh', color: '#F2C96B' },
];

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
          className="h-full w-full object-cover object-[center_28%] brightness-[1.08] contrast-[1.04]"
        />
        {/* Top & bottom dark void vignettes while keeping Jiuyou & Blood Moon clear */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,12,0.45) 0%, rgba(8,8,12,0.08) 32%, rgba(8,8,12,0.38) 68%, #08080C 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 88% 70% at 50% 42%, rgba(8,8,12,0) 0%, rgba(8,8,12,0.48) 100%)',
          }}
        />

        {/* Rising Crimson-Gold Ember Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {EMBERS.map((ember, idx) => (
            <span
              key={idx}
              className="animate-ember absolute bottom-0 rounded-full"
              style={
                {
                  left: ember.left,
                  width: `${ember.size}px`,
                  height: `${ember.size}px`,
                  backgroundColor: ember.color,
                  boxShadow: `0 0 ${ember.size * 2.5}px ${ember.color}`,
                  '--ember-duration': ember.duration,
                  '--ember-delay': ember.delay,
                  '--ember-mid-drift': ember.midDrift,
                  '--ember-drift': ember.drift,
                  '--ember-height': ember.height,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-end px-4 pb-10 pt-28 text-center sm:px-6 sm:pb-14 sm:pt-36 lg:px-8">
        <h1 className="sr-only">{content.hero.srOnlyTitle}</h1>
        <img
          src="./assets/ui/Logo_DarkSurvival.png"
          alt="Dark Survival"
          className="w-full max-w-[300px] drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)] sm:max-w-[430px] lg:max-w-[500px]"
        />

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F3EFE6]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-lg">
          {content.hero.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
          {isAvailable && RELEASE_CONFIG.downloadUrl ? (
            <a
              href={RELEASE_CONFIG.downloadUrl}
              download
              className="cta-shimmer inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#D4A84B] px-6 py-3.5 text-sm font-bold text-[#0B0A08] shadow-[0_0_28px_rgba(212,168,75,0.32)] transition-all hover:bg-[#F2C96B] hover:shadow-[0_0_36px_rgba(242,201,107,0.48)] active:scale-[0.98] sm:w-auto sm:text-base"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{primaryLabel}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onDownloadClick}
              className="cta-shimmer inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#D4A84B] px-6 py-3.5 text-sm font-bold text-[#0B0A08] shadow-[0_0_28px_rgba(212,168,75,0.32)] transition-all hover:bg-[#F2C96B] hover:shadow-[0_0_36px_rgba(242,201,107,0.48)] active:scale-[0.98] sm:w-auto sm:text-base"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{primaryLabel}</span>
            </button>
          )}

          <a
            href="#cot-truyen"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[rgba(212,168,75,0.45)] bg-[#121218]/85 px-6 py-3.5 text-sm font-semibold text-[#F3EFE6] transition-all hover:-translate-y-0.5 hover:border-[#F2C96B] hover:bg-[#1A1A24] active:scale-[0.98] sm:w-auto sm:text-base"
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
