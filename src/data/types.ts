export type Language = 'vi' | 'en';

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroStat {
  label: string;
  value: string;
}

export interface SurvivalCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accent: 'gold' | 'crimson' | 'jade';
  icons: { src: string; alt: string }[];
  featuredImage?: { src: string; alt: string };
}

export interface BiomeBossEntry {
  id: string;
  tabLabel: string;
  biomeName: string;
  accentColor: string;
  isAbyss?: boolean;
  bossName: string;
  bossTitle: string;
  bossSprite: string;
  keyName?: string;
  keyIcon?: string;
  caveSummary: string;
  highlights: string[];
  guardians?: {
    name: string;
    role: string;
    sprite: string;
    accent: string;
  }[];
  altarSprite?: string;
  vfxCircleSprite?: string;
}

export interface GearTier {
  id: string;
  label: string;
  color: string;
  sword: string;
  pickaxe: string;
  axe: string;
}

export interface TowerItem {
  id: string;
  name: string;
  tierLabel: string;
  role: string;
  sprite: string;
  accentColor: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    logoAriaLabel: string;
    mainNavAriaLabel: string;
    mobileNavAriaLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    langToggleLabel: string;
    biomeTabsAriaLabel: string;
    gearTabsAriaLabel: string;
    playerAlt: string;
    zoomImagePrefix: string;
    closeLightboxLabel: string;
    closeModalLabel: string;
    backToTopLabel: string;
    prevSlideLabel: string;
    nextSlideLabel: string;
    playVideoLabel: string;
    muteVideoLabel: string;
    unmuteVideoLabel: string;
    selectSlidePrefix: string;
  };
  brand: {
    name: string;
    studio: string;
    copyrightYear: string;
  };
  nav: NavItem[];
  navCta: string;
  hero: {
    srOnlyTitle: string;
    tagline: string;
    primaryCtaAvailable: string;
    primaryCtaComingSoon: string;
    secondaryCta: string;
    stats: HeroStat[];
  };
  storySection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: SurvivalCard[];
  };
  compendiumSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ariaLabel: string;
  };
  worldSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bossKeyLabel: string;
    altarCard: {
      eyebrow: string;
      title: string;
      description: string;
    };
    biomes: BiomeBossEntry[];
  };
  progressionSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    gearHeading: string;
    gearDescription: string;
    tierCounterPrefix: string;
    toolLabels: {
      sword: string;
      pickaxe: string;
      axe: string;
    };
    tiers: GearTier[];
    towersHeading: string;
    offenseTowersTitle: string;
    supportTowersTitle: string;
    offenseTowers: TowerItem[];
    supportTowers: TowerItem[];
  };
  gallerySection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholderLabel: string;
  };
  finalCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    forPlatformLabel: string;
  };
  downloadModal: {
    title: string;
    releaseNote: string;
    closeLabel: string;
    shareLabel: string;
    copiedLabel: string;
    platformLabel: string;
    platformValue: string;
    statusLabel: string;
    statusText: string;
  };
  footer: {
    credit: string;
    rights: string;
  };
}
