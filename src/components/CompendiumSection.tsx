import { Crown, PawPrint, Shield, Skull } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

type CardCategory = 'tower' | 'enemy' | 'animal' | 'boss';

interface CompendiumCardItem {
  id: string;
  src: string;
  category: CardCategory;
  accent: string;
}

const ROW_1_ITEMS: CompendiumCardItem[] = [
  { id: 'r1-tower-gold', src: './assets/towers/Tower_GoldAttack.png', category: 'tower', accent: '#EAB308' },
  { id: 'r1-enemy-knight', src: './assets/compendium/enemies/obsidian-knight.png', category: 'enemy', accent: '#C8282E' },
  { id: 'r1-animal-mammoth', src: './assets/compendium/animals/mammoth.png', category: 'animal', accent: '#D97706' },
  { id: 'r1-boss-cuu-u', src: './assets/bosses/boss-cuu-u.png', category: 'boss', accent: '#DC2626' },
  { id: 'r1-tower-emerald-c', src: './assets/towers/Tower_EmeraldCannon.png', category: 'tower', accent: '#10B981' },
  { id: 'r1-enemy-witch', src: './assets/compendium/enemies/zombie-witch.png', category: 'enemy', accent: '#A855F7' },
  { id: 'r1-tower-heal', src: './assets/towers/Tower_Healing_Advanced.png', category: 'tower', accent: '#4FD1C5' },
  { id: 'r1-animal-tiger', src: './assets/compendium/animals/tiger.png', category: 'animal', accent: '#D97706' },
  { id: 'r1-enemy-golem', src: './assets/compendium/enemies/lava-golem.png', category: 'enemy', accent: '#C8282E' },
  { id: 'r1-boss-red-dragon', src: './assets/bosses/boss-red-dragon.png', category: 'boss', accent: '#F2C96B' },
  { id: 'r1-tower-obsidian-c', src: './assets/towers/Tower_ObsidianCannon.png', category: 'tower', accent: '#A855F7' },
  { id: 'r1-animal-rhino', src: './assets/compendium/animals/snow-rhino.png', category: 'animal', accent: '#10B981' },
  { id: 'r1-tower-stone', src: './assets/towers/Tower_StoneAttack.png', category: 'tower', accent: '#9CA3AF' },
  { id: 'r1-enemy-mage-blue', src: './assets/compendium/enemies/zombie-mage-blue.png', category: 'enemy', accent: '#A855F7' },
];

const ROW_2_ITEMS: CompendiumCardItem[] = [
  { id: 'r2-enemy-mummy', src: './assets/compendium/enemies/sand-mummy.png', category: 'enemy', accent: '#A855F7' },
  { id: 'r2-tower-diamond', src: './assets/towers/Tower_DiamondCannon.png', category: 'tower', accent: '#38BDF8' },
  { id: 'r2-boss-skel-dragon', src: './assets/bosses/boss-skeleton-dragon.png', category: 'boss', accent: '#F2C96B' },
  { id: 'r2-animal-lion', src: './assets/compendium/animals/lion.png', category: 'animal', accent: '#D97706' },
  { id: 'r2-tower-ruby-c', src: './assets/towers/Tower_RubyCannon.png', category: 'tower', accent: '#F43F5E' },
  { id: 'r2-enemy-yeti', src: './assets/compendium/enemies/snow-yeti.png', category: 'enemy', accent: '#A855F7' },
  { id: 'r2-boss-white-wuchang', src: './assets/bosses/miniboss-white-wuchang.png', category: 'boss', accent: '#F2C96B' },
  { id: 'r2-tower-slow', src: './assets/towers/Tower_SpeedDown_Advanced.png', category: 'tower', accent: '#38BDF8' },
  { id: 'r2-animal-turtle', src: './assets/compendium/animals/giant-turtle.png', category: 'animal', accent: '#10B981' },
  { id: 'r2-enemy-giant', src: './assets/compendium/enemies/zombie-giant.png', category: 'enemy', accent: '#C8282E' },
  { id: 'r2-tower-obsidian-a', src: './assets/towers/Tower_ObsidianAttack.png', category: 'tower', accent: '#A855F7' },
  { id: 'r2-boss-spider', src: './assets/bosses/boss-giant-spider.png', category: 'boss', accent: '#DC2626' },
  { id: 'r2-enemy-mage-red', src: './assets/compendium/enemies/zombie-mage-red.png', category: 'enemy', accent: '#C8282E' },
  { id: 'r2-tower-silver', src: './assets/towers/Tower_SilverCannon.png', category: 'tower', accent: '#CBD5E1' },
];

const ROW_3_ITEMS: CompendiumCardItem[] = [
  { id: 'r3-animal-deer', src: './assets/compendium/animals/deer.png', category: 'animal', accent: '#10B981' },
  { id: 'r3-tower-wood', src: './assets/towers/Tower_WoodAttack.png', category: 'tower', accent: '#B45309' },
  { id: 'r3-enemy-butcher', src: './assets/compendium/enemies/zombie-butcher.png', category: 'enemy', accent: '#C8282E' },
  { id: 'r3-boss-black-wuchang', src: './assets/bosses/miniboss-black-wuchang.png', category: 'boss', accent: '#DC2626' },
  { id: 'r3-tower-iron', src: './assets/towers/Tower_IronCannon.png', category: 'tower', accent: '#94A3B8' },
  { id: 'r3-animal-bear', src: './assets/compendium/animals/polar-bear.png', category: 'animal', accent: '#10B981' },
  { id: 'r3-boss-worm', src: './assets/bosses/boss-giant-worm.png', category: 'boss', accent: '#F2C96B' },
  { id: 'r3-tower-emerald-a', src: './assets/towers/Tower_EmeraldAttack.png', category: 'tower', accent: '#10B981' },
  { id: 'r3-enemy-armored', src: './assets/compendium/enemies/zombie-armored.png', category: 'enemy', accent: '#A855F7' },
  { id: 'r3-tower-ruby-a', src: './assets/towers/Tower_RubyAttack.png', category: 'tower', accent: '#F43F5E' },
  { id: 'r3-animal-boar', src: './assets/compendium/animals/boar.png', category: 'animal', accent: '#D97706' },
  { id: 'r3-boss-snake', src: './assets/bosses/boss-giant-snake.png', category: 'boss', accent: '#F2C96B' },
  { id: 'r3-tower-powerdown', src: './assets/towers/Tower_PowerDown_Advanced.png', category: 'tower', accent: '#A855F7' },
  { id: 'r3-enemy-zombie', src: './assets/compendium/enemies/zombie.png', category: 'enemy', accent: '#C8282E' },
];

const MARQUEE_ROWS = [
  { items: ROW_1_ITEMS, animClass: 'animate-marquee-row-1', spacingClass: '' },
  { items: ROW_2_ITEMS, animClass: 'animate-marquee-row-2', spacingClass: 'mt-3 sm:mt-4' },
  { items: ROW_3_ITEMS, animClass: 'animate-marquee-row-3', spacingClass: 'mt-3 sm:mt-4' },
] as const;

function CategoryBadge({ category, accent }: { category: CardCategory; accent: string }) {
  const Icon =
    category === 'boss'
      ? Crown
      : category === 'enemy'
        ? Skull
        : category === 'animal'
          ? PawPrint
          : Shield;

  return (
    <span
      className="pointer-events-none absolute -bottom-1 -right-1 z-20 flex h-6 w-6 items-center justify-center rounded-full border bg-[#08080C] shadow-md"
      style={{ borderColor: accent, color: accent }}
      aria-hidden="true"
    >
      <Icon className="h-3.5 w-3.5" />
    </span>
  );
}

function CompendiumCard({ item, instanceKey }: { item: CompendiumCardItem; instanceKey: string }) {
  const isBoss = item.category === 'boss';

  if (item.category === 'animal') {
    const gradientId = `hex-bg-${instanceKey}`;
    return (
      <div className="group relative h-24 w-24 shrink-0 transition-transform duration-200 hover:z-20 hover:scale-110 sm:h-28 sm:w-28">
        {/* Crisp SVG Hexagonal Frame */}
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full overflow-visible drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={gradientId} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor={item.accent} stopOpacity="0.24" />
              <stop offset="100%" stopColor="#121218" stopOpacity="0.98" />
            </radialGradient>
          </defs>
          <polygon
            points="50,3 94,27 94,73 50,97 6,73 6,27"
            fill={`url(#${gradientId})`}
            stroke={item.accent}
            strokeWidth="2.4"
            strokeLinejoin="round"
            className="transition-all duration-200 group-hover:brightness-125"
          />
        </svg>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-3.5 sm:p-4">
          <img
            src={item.src}
            alt=""
            className="max-h-full max-w-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
            loading="lazy"
            draggable={false}
          />
        </div>
        <CategoryBadge category={item.category} accent={item.accent} />
      </div>
    );
  }

  return (
    <div
      style={{
        borderColor: item.accent,
        boxShadow: isBoss
          ? `0 0 22px ${item.accent}42, inset 0 0 18px ${item.accent}24`
          : `0 0 12px ${item.accent}22`,
      }}
      className="group relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 bg-[#121218] p-2.5 transition-all duration-200 hover:z-20 hover:scale-110 hover:brightness-115 sm:h-28 sm:w-28 sm:p-3"
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[14px]"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${item.accent}${isBoss ? '30' : '1E'}, transparent 72%)`,
        }}
        aria-hidden="true"
      />
      <img
        src={item.src}
        alt=""
        className="relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_5px_12px_rgba(0,0,0,0.7)]"
        loading="lazy"
        draggable={false}
      />
      <CategoryBadge category={item.category} accent={item.accent} />
    </div>
  );
}

export function CompendiumSection() {
  const { content } = useLanguage();
  const { eyebrow, title, subtitle, ariaLabel } = content.compendiumSection;

  return (
    <section
      id="bach-khoa"
      aria-label={ariaLabel}
      className="relative overflow-hidden py-20 sm:py-24"
    >
      <div className="gold-hairline mx-auto mb-16 h-px max-w-5xl" aria-hidden="true" />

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

      {/* Triple-Row Infinite Marquee (always moving right-to-left, never pauses on hover) */}
      <div className="relative mt-12 w-full overflow-x-hidden py-4">
        {/* Left & Right Void Fade Masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 sm:w-28"
          style={{
            background: 'linear-gradient(90deg, #08080C 0%, rgba(8,8,12,0) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 sm:w-28"
          style={{
            background: 'linear-gradient(270deg, #08080C 0%, rgba(8,8,12,0) 100%)',
          }}
          aria-hidden="true"
        />

        {MARQUEE_ROWS.map((row) => (
          <div
            key={row.animClass}
            className={`${row.spacingClass} flex w-max items-center gap-4 py-2 sm:gap-5 ${row.animClass}`.trim()}
          >
            {[...row.items, ...row.items, ...row.items, ...row.items].map((item, idx) => {
              const instanceKey = `${item.id}-${idx}`;
              return <CompendiumCard key={instanceKey} item={item} instanceKey={instanceKey} />;
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
