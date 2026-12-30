import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

const ACCENT_STYLES = {
  gold: {
    badge: 'border-[rgba(212,168,75,0.35)] text-[#F2C96B] bg-[#D4A84B]/10',
    glow: 'from-[#D4A84B]/10 via-transparent to-transparent',
    borderHover: 'hover:border-[rgba(212,168,75,0.55)] hover:shadow-[0_14px_34px_rgba(212,168,75,0.12)]',
  },
  crimson: {
    badge: 'border-[#C8282E]/45 text-[#F87171] bg-[#C8282E]/12',
    glow: 'from-[#C8282E]/12 via-transparent to-transparent',
    borderHover: 'hover:border-[#C8282E]/65 hover:shadow-[0_14px_34px_rgba(200,40,46,0.16)]',
  },
  jade: {
    badge: 'border-[#4FD1C5]/35 text-[#4FD1C5] bg-[#4FD1C5]/10',
    glow: 'from-[#4FD1C5]/10 via-transparent to-transparent',
    borderHover: 'hover:border-[#4FD1C5]/55 hover:shadow-[0_14px_34px_rgba(79,209,197,0.13)]',
  },
};

export function StorySection() {
  const { content } = useLanguage();
  const { eyebrow, title, subtitle, cards } = content.storySection;

  return (
    <section id="cot-truyen" className="relative overflow-hidden py-20 sm:py-28">
      {/* Subtle Atmospheric Loading_BG backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="./assets/ui/Loading_BG.webp"
          alt=""
          className="h-full w-full object-cover opacity-[0.09]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #08080C 0%, rgba(8,8,12,0.55) 28%, rgba(8,8,12,0.55) 72%, #08080C 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal className="mx-auto max-w-4xl text-center">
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

        {/* 4 Bento Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {cards.map((card, idx) => {
            const style = ACCENT_STYLES[card.accent];
            const stepNum = `0${idx + 1}`;
            return (
              <Reveal key={card.id} delayMs={idx * 70} className="h-full">
                <article
                  className={`group relative h-full overflow-hidden rounded-xl border border-[rgba(212,168,75,0.16)] bg-[#121218]/95 p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-7 ${style.borderHover}`}
                >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow}`}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono-tech text-[11px] font-medium ${style.badge}`}
                      >
                        {card.subtitle}
                      </span>
                      <span className="font-mono-tech text-xs text-[#A6A095]/70">
                        {stepNum}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-[#F3EFE6]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A6A095] sm:text-[15px]">
                      {card.description}
                    </p>
                  </div>

                  {/* Real Game Asset Showcase inside each card */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(212,168,75,0.12)] pt-5 xl:flex-nowrap">
                    <div className="flex flex-wrap items-center gap-2">
                      {card.icons.map((icon) => (
                        <div
                          key={icon.alt}
                          title={icon.alt}
                          className={`flex items-center gap-2 rounded-lg border border-[rgba(212,168,75,0.16)] bg-[#1A1A24]/90 px-2.5 py-2 ${
                            card.icons.length <= 3 ? 'whitespace-nowrap' : ''
                          }`}
                        >
                          <img
                            src={icon.src}
                            alt={icon.alt}
                            className="h-8 w-8 shrink-0 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-9 sm:w-9"
                            loading="lazy"
                          />
                          {card.icons.length <= 3 && (
                            <span className="text-xs font-medium text-[#F3EFE6]/90">
                              {icon.alt}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {card.id === 'day-build' && (
                      <img
                        src="./assets/characters/player-survivor.png"
                        alt={content.a11y.playerAlt}
                        className="hidden h-14 w-auto shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110 sm:block"
                        loading="lazy"
                      />
                    )}

                    {card.featuredImage && (
                      <img
                        src={card.featuredImage.src}
                        alt={card.featuredImage.alt}
                        className="h-16 w-auto shrink-0 object-contain drop-shadow-[0_0_16px_rgba(212,168,75,0.3)] transition-transform duration-300 group-hover:scale-110 sm:h-20"
                        loading="lazy"
                      />
                    )}
                  </div>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
