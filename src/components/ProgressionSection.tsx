import { useState } from 'react';
import { Hammer, Shield, Sparkles, Swords } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

export function ProgressionSection() {
  const { content } = useLanguage();
  const {
    eyebrow,
    title,
    subtitle,
    gearHeading,
    gearDescription,
    tierCounterPrefix,
    toolLabels,
    tiers,
    towersHeading,
    offenseTowersTitle,
    supportTowersTitle,
    offenseTowers,
    supportTowers,
  } = content.progressionSection;

  const [selectedTierIdx, setSelectedTierIdx] = useState<number>(0);
  const activeTier = tiers[selectedTierIdx] ?? tiers[0];

  const tools = [
    { key: 'sword', label: toolLabels.sword, src: activeTier.sword },
    { key: 'pickaxe', label: toolLabels.pickaxe, src: activeTier.pickaxe },
    { key: 'axe', label: toolLabels.axe, src: activeTier.axe },
  ];

  return (
    <section id="trang-bi-thap" className="relative py-20 sm:py-28">
      <div className="gold-hairline mx-auto mb-20 h-px max-w-5xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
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

        {/* ===== PART A: 9-TIER GEAR PROGRESSION ===== */}
        <Reveal delayMs={70}>
        <div className="mt-12 rounded-2xl border border-[rgba(212,168,75,0.2)] bg-[#121218] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#D4A84B]">
                <Hammer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{gearHeading}</span>
              </div>
              <p className="mt-1.5 text-sm text-[#A6A095]">{gearDescription}</p>
            </div>
            <div className="font-mono-tech text-xs text-[#F2C96B]">
              {tierCounterPrefix} {selectedTierIdx + 1} / {tiers.length} — {activeTier.label}
            </div>
          </div>

          {/* 9-Tier Selector Bar */}
          <div
            role="tablist"
            aria-label={content.a11y.gearTabsAriaLabel}
            className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9"
          >
            {tiers.map((tier, index) => {
              const isSelected = index === selectedTierIdx;
              return (
                <button
                  key={tier.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTierIdx(index)}
                  style={{
                    borderColor: isSelected ? tier.color : 'rgba(212,168,75,0.16)',
                    boxShadow: isSelected ? `0 0 16px ${tier.color}30` : undefined,
                  }}
                  className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-2.5 text-center transition-all ${
                    isSelected
                      ? 'bg-[#1A1A24] text-[#F3EFE6]'
                      : 'bg-[#08080C]/65 text-[#A6A095] hover:bg-[#1A1A24] hover:text-[#F3EFE6]'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: tier.color }}
                    aria-hidden="true"
                  />
                  <span className="font-mono-tech text-[10px] opacity-70">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-semibold leading-tight">
                    {tier.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Synchronized 3-Tool Showcase */}
          <div
            key={activeTier.id}
            className="animate-fade-scale-in mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {tools.map((tool) => (
              <div
                key={tool.key}
                style={{ borderColor: `${activeTier.color}40` }}
                className="group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border bg-[#08080C]/85 px-6 py-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.55)]"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-15 transition-opacity duration-300 group-hover:opacity-28"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${activeTier.color}, transparent 70%)`,
                  }}
                  aria-hidden="true"
                />
                <img
                  src={tool.src}
                  alt={`${tool.label} — ${activeTier.label}`}
                  className="relative z-10 h-24 w-24 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-110 sm:h-28 sm:w-28"
                />
                <p className="relative z-10 mt-4 font-display text-lg font-bold text-[#F3EFE6]">
                  {tool.label}
                </p>
                <p
                  className="relative z-10 mt-0.5 font-mono-tech text-xs font-medium"
                  style={{ color: activeTier.color }}
                >
                  {activeTier.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        </Reveal>

        {/* ===== PART B: CULTIVATION DEFENSE TOWERS ===== */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-[#D4A84B]" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold text-[#F3EFE6] sm:text-3xl">
              {towersHeading}
            </h3>
          </div>

          {/* Group 1: Attack & Cannon Towers */}
          <div className="mt-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F2C96B]">
              <Swords className="h-4 w-4" aria-hidden="true" />
              <span>{offenseTowersTitle}</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {offenseTowers.map((tower, idx) => (
                <Reveal key={tower.id} delayMs={idx * 70}>
                  <article className="surface-card group flex h-full items-center gap-4 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#1A1A24] hover:shadow-[0_14px_30px_rgba(0,0,0,0.45)]">
                    <div
                      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border bg-[#08080C]/80 p-2"
                      style={{ borderColor: `${tower.accentColor}40` }}
                    >
                      <img
                        src={tower.sprite}
                        alt={tower.name}
                        className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0">
                      <span
                        className="font-mono-tech text-[11px] font-medium"
                        style={{ color: tower.accentColor }}
                      >
                        {tower.tierLabel}
                      </span>
                      <h4 className="mt-0.5 font-display text-lg font-bold text-[#F3EFE6]">
                        {tower.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#A6A095]">
                        {tower.role}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Group 2: Special Support Towers */}
          <div className="mt-10">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#4FD1C5]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{supportTowersTitle}</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {supportTowers.map((tower, idx) => (
                <Reveal key={tower.id} delayMs={idx * 70}>
                  <article className="surface-card group flex h-full items-center gap-4 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#1A1A24] hover:shadow-[0_14px_30px_rgba(0,0,0,0.45)]">
                    <div
                      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border bg-[#08080C]/80 p-2"
                      style={{ borderColor: `${tower.accentColor}45` }}
                    >
                      <img
                        src={tower.sprite}
                        alt={tower.name}
                        className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0">
                      <span
                        className="font-mono-tech text-[11px] font-medium"
                        style={{ color: tower.accentColor }}
                      >
                        {tower.tierLabel}
                      </span>
                      <h4 className="mt-0.5 font-display text-lg font-bold text-[#F3EFE6]">
                        {tower.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#A6A095]">
                        {tower.role}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
