import { useState } from 'react';
import { Flame, KeyRound, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

export function WorldBossSection() {
  const { content } = useLanguage();
  const { eyebrow, title, subtitle, bossKeyLabel, altarCard, biomes } = content.worldSection;
  const [activeId, setActiveId] = useState<string>(biomes[0].id);

  const active = biomes.find((b) => b.id === activeId) ?? biomes[0];

  return (
    <section id="the-gioi-boss" className="relative py-20 sm:py-28">
      <div className="gold-hairline mx-auto mb-20 h-px max-w-5xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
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

        {/* 6 Horizontal Tabs */}
        <div
          role="tablist"
          aria-label={content.a11y.biomeTabsAriaLabel}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {biomes.map((biome) => {
            const isSelected = biome.id === active.id;
            return (
              <button
                key={biome.id}
                role="tab"
                type="button"
                id={`tab-${biome.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${biome.id}`}
                onClick={() => setActiveId(biome.id)}
                style={{
                  borderColor: isSelected
                    ? biome.accentColor
                    : biome.isAbyss
                      ? 'rgba(220, 38, 38, 0.42)'
                      : 'rgba(212, 168, 75, 0.16)',
                  boxShadow: isSelected
                    ? `0 0 20px ${biome.accentColor}30`
                    : undefined,
                }}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
                  isSelected
                    ? 'bg-[#1A1A24] text-[#F3EFE6]'
                    : biome.isAbyss
                      ? 'bg-[#121218] text-[#FCA5A5] hover:bg-[#1A1A24] hover:text-[#F3EFE6]'
                      : 'bg-[#121218] text-[#A6A095] hover:bg-[#1A1A24] hover:text-[#F3EFE6]'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: biome.accentColor }}
                  aria-hidden="true"
                />
                <span>{biome.tabLabel}</span>
                {biome.isAbyss && (
                  <Flame className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <Reveal delayMs={80}>
        <div
          key={active.id}
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          style={{
            borderColor: `${active.accentColor}55`,
          }}
          className="animate-fade-scale-in relative mt-8 overflow-hidden rounded-2xl border bg-[#121218] p-6 sm:p-8 lg:p-10"
        >
          {/* Biome subtle radial glow */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full opacity-20 blur-3xl lg:left-1/4"
            style={{ backgroundColor: active.accentColor }}
            aria-hidden="true"
          />

          {active.isAbyss ? (
            /* ===== TAB 6: PURGATORY ABYSS — JIUYOU + BLACK & WHITE WUCHANG ===== */
            <div className="relative z-10 flex flex-col gap-10">
              {/* Arena Visual Stage */}
              <div className="relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-xl border border-[#DC2626]/35 bg-[#08080C]/85 px-4 py-12 sm:min-h-[440px] sm:py-16">
                <div className="relative z-10 grid w-full max-w-4xl grid-cols-2 items-end gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-6">
                  {/* Left Guardian: Black Wuchang */}
                  {active.guardians?.[0] && (
                    <div className="relative z-10 order-2 flex flex-col items-center sm:order-1">
                      <img
                        src={active.guardians[0].sprite}
                        alt={active.guardians[0].name}
                        className="h-36 w-auto object-contain drop-shadow-[0_10px_24px_rgba(200,40,46,0.32)] sm:h-56"
                      />
                      <span className="mt-3 text-center font-display text-lg font-bold text-[#F3EFE6]">
                        {active.guardians[0].name}
                      </span>
                      <span className="text-center font-mono-tech text-[11px] uppercase tracking-wider text-[#FCA5A5]">
                        {active.guardians[0].role}
                      </span>
                    </div>
                  )}

                  {/* Centerpiece: True Final Boss Jiuyou */}
                  <div className="col-span-2 order-1 flex flex-col items-center sm:col-span-1 sm:order-2">
                    <div className="relative flex items-center justify-center">
                      {/* Slowly rotating gold summoning circle anchored behind Jiuyou */}
                      {active.vfxCircleSprite && (
                        <img
                          src={active.vfxCircleSprite}
                          alt=""
                          aria-hidden="true"
                          className="animate-altar-spin pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain opacity-30 sm:h-[340px] sm:w-[340px] lg:h-[420px] lg:w-[420px]"
                        />
                      )}
                      <img
                        src={active.bossSprite}
                        alt={active.bossName}
                        className="animate-subtle-float relative z-10 h-60 w-auto object-contain drop-shadow-[0_14px_34px_rgba(220,38,38,0.45)] sm:h-72"
                      />
                    </div>
                    <h3 className="relative z-10 mt-3 font-display text-3xl font-bold text-[#F2C96B]">
                      {active.bossName}
                    </h3>
                    <p className="relative z-10 text-center text-xs text-[#A6A095] sm:text-sm">
                      {active.bossTitle}
                    </p>
                  </div>

                  {/* Right Guardian: White Wuchang */}
                  {active.guardians?.[1] && (
                    <div className="relative z-10 order-3 flex flex-col items-center sm:order-3">
                      <img
                        src={active.guardians[1].sprite}
                        alt={active.guardians[1].name}
                        className="h-36 w-auto -scale-x-100 object-contain drop-shadow-[0_10px_24px_rgba(79,209,197,0.3)] sm:h-56"
                      />
                      <span className="mt-3 text-center font-display text-lg font-bold text-[#F3EFE6]">
                        {active.guardians[1].name}
                      </span>
                      <span className="text-center font-mono-tech text-[11px] uppercase tracking-wider text-[#4FD1C5]">
                        {active.guardians[1].role}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Lore & Altar Info Row */}
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <div className="inline-flex items-center gap-2 rounded-md border border-[#DC2626]/40 bg-[#DC2626]/10 px-3 py-1 font-mono-tech text-xs text-[#FCA5A5]">
                    {active.biomeName}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#F3EFE6]/90 sm:text-base">
                    {active.caveSummary}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#A6A095]">
                    {active.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A84B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Summoning Altar Card */}
                {active.altarSprite && (
                  <div className="group flex items-center gap-4 rounded-xl border border-[rgba(212,168,75,0.35)] bg-[#1A1A24] p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F2C96B] hover:shadow-[0_12px_28px_rgba(212,168,75,0.16)]">
                    <img
                      src={active.altarSprite}
                      alt={altarCard.title}
                      className="h-20 w-20 shrink-0 object-contain drop-shadow-[0_0_14px_rgba(212,168,75,0.35)] transition-transform duration-300 group-hover:scale-110"
                    />
                    <div>
                      <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D4A84B]">
                        {altarCard.eyebrow}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-[#F3EFE6]">
                        {altarCard.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A6A095]">
                        {altarCard.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* ===== 5 BIOME CAVE BOSSES ===== */
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Boss Sprite Stage */}
              <div className="flex flex-col items-center justify-center rounded-xl border border-[rgba(212,168,75,0.14)] bg-[#08080C]/80 p-6 sm:min-h-[340px] lg:col-span-6">
                <img
                  src={active.bossSprite}
                  alt={active.bossName}
                  className="animate-subtle-float max-h-[260px] w-auto object-contain sm:max-h-[300px]"
                  style={{
                    filter: `drop-shadow(0 16px 30px ${active.accentColor}40)`,
                  }}
                />
              </div>

              {/* Boss Details & Cave Info */}
              <div className="flex flex-col gap-5 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center rounded-md border px-3 py-1 font-mono-tech text-xs font-medium"
                    style={{
                      borderColor: `${active.accentColor}66`,
                      color: active.accentColor,
                      backgroundColor: `${active.accentColor}15`,
                    }}
                  >
                    {active.biomeName}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-bold text-[#F3EFE6] sm:text-4xl">
                    {active.bossName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#D4A84B]">
                    {active.bossTitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#F3EFE6]/88 sm:text-base">
                  {active.caveSummary}
                </p>

                <ul className="space-y-2 text-sm text-[#A6A095]">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ShieldAlert
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: active.accentColor }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Boss Key Card */}
                {active.keyName && active.keyIcon && (
                  <div className="group mt-1 flex items-center gap-4 rounded-xl border border-[rgba(212,168,75,0.28)] bg-[#1A1A24] p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F2C96B] hover:shadow-[0_12px_28px_rgba(212,168,75,0.16)]">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[rgba(212,168,75,0.22)] bg-[#121218]">
                      <img
                        src={active.keyIcon}
                        alt={active.keyName}
                        className="h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div>
                      <p className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#D4A84B]">
                        <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                        {bossKeyLabel}
                      </p>
                      <p className="mt-0.5 font-display text-lg font-bold text-[#F3EFE6]">
                        {active.keyName}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
