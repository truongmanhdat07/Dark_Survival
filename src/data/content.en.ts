import type { SiteContent } from './types';

export const CONTENT_EN: SiteContent = {
  meta: {
    title: 'Dark Survival — Dark Fantasy Survival | Angespur',
    description:
      'When darkness devours the realm, your stronghold is the last line of survival. Conquer 5 Great Dungeons and challenge the Purgatory Abyss.',
  },

  a11y: {
    logoAriaLabel: 'Dark Survival — Back to top',
    mainNavAriaLabel: 'Main navigation',
    mobileNavAriaLabel: 'Mobile navigation',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    langToggleLabel: 'Select display language',
    biomeTabsAriaLabel: '5 Biomes and the Purgatory Abyss',
    gearTabsAriaLabel: 'Select gear material tier from 1 to 9',
    playerAlt: 'Survivor character in Dark Survival',
    zoomImagePrefix: 'Expand image',
    closeLightboxLabel: 'Close image preview',
    closeModalLabel: 'Close dialog',
  },

  brand: {
    name: 'Dark Survival',
    studio: 'Angespur',
    copyrightYear: '2026',
  },

  nav: [
    { label: 'Story', href: '#cot-truyen' },
    { label: 'World & Bosses', href: '#the-gioi-boss' },
    { label: 'Gear & Towers', href: '#trang-bi-thap' },
    { label: 'Gallery', href: '#thu-vien' },
    { label: 'Specs', href: '#cau-hinh' },
  ],

  navCta: 'Download',

  hero: {
    srOnlyTitle: 'Dark Survival — Dark Fantasy Survival',
    tagline:
      'When darkness devours the realm, your stronghold is the last line of survival. Conquer 5 Great Dungeons and challenge the Purgatory Abyss.',
    primaryCtaAvailable: 'Download',
    primaryCtaComingSoon: 'Coming Soon',
    secondaryCta: 'Explore the Realm',
    stats: [
      { label: 'Realm', value: '5 Dark Biomes' },
      { label: 'Dungeons', value: '5 Great Dungeons' },
      { label: 'Progression', value: '9 Tiers of Gear & Towers' },
      { label: 'Final Trial', value: 'The Purgatory Abyss' },
    ],
  },

  storySection: {
    eyebrow: 'SURVIVAL JOURNEY',
    title: 'Build by Day. Survive the Blood Moon. Unseal the Abyss.',
    subtitle:
      'In an unforgiving dark realm, every moment of daylight is vital preparation for the night ahead.',
    cards: [
      {
        id: 'day-build',
        title: 'Build Your Stronghold by Day',
        subtitle: 'Gather · Craft',
        description:
          'Gather resources, keep the fire burning, forge your gear, and fortify your stronghold before darkness falls.',
        accent: 'gold',
        icons: [
          { src: './assets/stations/campfire.png', alt: 'Campfire' },
          { src: './assets/stations/Worktable.png', alt: 'Worktable' },
          { src: './assets/stations/Purifier_Advanced.png', alt: 'Water Purifier' },
        ],
      },
      {
        id: 'stats-weather',
        title: 'Endure Harsh Nature',
        subtitle: 'Survival · Weather',
        description:
          'Stay alive against hunger, thirst, and extreme temperatures as rainstorms, blizzards, lightning, and meteor showers strike without warning.',
        accent: 'jade',
        icons: [
          { src: './assets/ui/Icon_Stat_HP.png', alt: 'Health' },
          { src: './assets/ui/Icon_Stat_Hunger.png', alt: 'Hunger' },
          { src: './assets/ui/Icon_Stat_Water.png', alt: 'Thirst' },
          { src: './assets/ui/Icon_Stat_Temperature.png', alt: 'Temperature' },
          { src: './assets/ui/Icon_Weather_Rain.png', alt: 'Rain' },
          { src: './assets/ui/Icon_Weather_Snow.png', alt: 'Blizzard' },
          { src: './assets/ui/Icon_Weather_Meteor.png', alt: 'Meteor Shower' },
        ],
      },
      {
        id: 'blood-moon',
        title: 'Defend Against the Blood Moon',
        subtitle: 'Nightfall · Blood Moon',
        description:
          'When night descends and the Blood Moon rises, relentless monsters close in. Your Cultivation Defense Towers stand as the final line of defense.',
        accent: 'crimson',
        icons: [
          { src: './assets/ui/Icon_BloodMoon.png', alt: 'Blood Moon' },
          { src: './assets/towers/Tower_GoldAttack.png', alt: 'Attack Tower' },
          { src: './assets/towers/Tower_Healing_Advanced.png', alt: 'Healing Tower' },
        ],
      },
      {
        id: 'full-moon-ritual',
        title: 'The Full Moon Ritual',
        subtitle: 'Altar · Ritual',
        description:
          'Stand before the Summoning Altar beneath the full moon and awaken an ancient ritual to unseal the gate to the Purgatory Abyss.',
        accent: 'gold',
        icons: [
          { src: './assets/ui/Icon_FullMoon.png', alt: 'Full Moon' },
          { src: './assets/effects/VFX_SummonAltar_GoldCircle.png', alt: 'Ancient Seal' },
        ],
        featuredImage: {
          src: './assets/stations/Summoning_Altar.png',
          alt: 'Summoning Altar',
        },
      },
    ],
  },

  worldSection: {
    eyebrow: 'THE DARK REALM',
    title: '5 Biomes, 5 Great Dungeons & The Purgatory Abyss',
    subtitle:
      'Each realm conceals a perilous dungeon and a fearsome guardian. Claim all 5 ancient keys to reach the deepest secret of the abyss.',
    bossKeyLabel: 'Boss Key',
    altarCard: {
      eyebrow: 'Full Moon Ritual',
      title: 'Summoning Altar',
      description:
        'Where the ancient ritual awakens beneath the full moon to open the gate into the Purgatory Abyss.',
    },
    biomes: [
      {
        id: 'plains',
        tabLabel: 'Plains',
        biomeName: 'Plains',
        accentColor: '#65A30D',
        bossName: 'Giant Worm',
        bossTitle: 'Guardian of the Plains Dungeon',
        bossSprite: './assets/bosses/boss-giant-worm.png',
        keyName: 'Earthmaw Key',
        keyIcon: './assets/keys/BossKey_Plains.png',
        caveSummary:
          'Beneath the shadowed plains lies the cavernous lair of the Giant Worm, bursting from the earth to devour any who trespass.',
        highlights: [
          'The first threshold on your descent through the 5 Great Dungeons.',
          'Outrun the threat of collapse as tremors shake the subterranean tunnels.',
        ],
      },
      {
        id: 'jungle',
        tabLabel: 'Jungle',
        biomeName: 'Jungle',
        accentColor: '#10B981',
        bossName: 'Giant Snake',
        bossTitle: 'Guardian of the Jungle Dungeon',
        bossSprite: './assets/bosses/boss-giant-snake.png',
        keyName: 'Blackgold Key',
        keyIcon: './assets/keys/BossKey_Jungle.png',
        caveSummary:
          'Deep within the venomous wilds, a damp cavern serves as the hunting ground of the Giant Snake and its lethal ambushes.',
        highlights: [
          'Thick gloom and toxic mist shroud every winding cavern path.',
          'Slay the Giant Snake to claim the Blackgold Key.',
        ],
      },
      {
        id: 'desert',
        tabLabel: 'Desert',
        biomeName: 'Desert',
        accentColor: '#D97706',
        bossName: 'Skeleton Dragon',
        bossTitle: 'Guardian of the Desert Dungeon',
        bossSprite: './assets/bosses/boss-skeleton-dragon.png',
        keyName: 'Netherbone Key',
        keyIcon: './assets/keys/BossKey_Desert.png',
        caveSummary:
          'Buried beneath scorching dunes stands a ruined tomb where the Skeleton Dragon watches over an ancient relic.',
        highlights: [
          'Relentless heat and forgotten ruins surround this forsaken wasteland.',
          'Defeat the Skeleton Dragon to seize the Netherbone Key.',
        ],
      },
      {
        id: 'snow',
        tabLabel: 'Snow',
        biomeName: 'Snow',
        accentColor: '#38BDF8',
        bossName: 'Giant Spider',
        bossTitle: 'Guardian of the Snow Dungeon',
        bossSprite: './assets/bosses/boss-giant-spider.png',
        keyName: 'Frostbone Key',
        keyIcon: './assets/keys/BossKey_Snow.png',
        caveSummary:
          'Inside a freezing glacial cavern, the Giant Spider weaves its silent traps for survivors lost in the frost.',
        highlights: [
          'Biting cold tests every breath across the frozen expanse.',
          'Overcome the Giant Spider to claim the Frostbone Key.',
        ],
      },
      {
        id: 'volcano',
        tabLabel: 'Volcano',
        biomeName: 'Volcano',
        accentColor: '#EA580C',
        bossName: 'Red Dragon',
        bossTitle: 'Guardian of the Volcano Dungeon',
        bossSprite: './assets/bosses/boss-red-dragon.png',
        keyName: 'Crimson Wyrm Key',
        keyIcon: './assets/keys/BossKey_Volcano.png',
        caveSummary:
          'At the molten heart of the volcano dwells the Red Dragon — the fiercest trial among the 5 Great Dungeons.',
        highlights: [
          'Scorching magma and devastating blasts of dragonfire fill the chamber.',
          'Claim the Crimson Wyrm Key to complete your hunt for the ancient keys.',
        ],
      },
      {
        id: 'abyss',
        tabLabel: 'Purgatory Abyss',
        biomeName: 'Purgatory Abyss',
        accentColor: '#DC2626',
        isAbyss: true,
        bossName: 'Jiuyou',
        bossTitle: 'Lord of the Nine Abysses',
        bossSprite: './assets/bosses/boss-cuu-u.png',
        caveSummary:
          'Beyond the gate unsealed at the Summoning Altar lies the Purgatory Abyss — a domain of absolute darkness with no retreat.',
        highlights: [
          'Confront Jiuyou alongside his two guardians, Black Wuchang and White Wuchang.',
          'The ultimate battle that decides every survivor’s fate.',
        ],
        guardians: [
          {
            name: 'Black Wuchang',
            role: 'Abyssal Guardian',
            sprite: './assets/bosses/miniboss-black-wuchang.png',
            accent: '#C8282E',
          },
          {
            name: 'White Wuchang',
            role: 'Abyssal Guardian',
            sprite: './assets/bosses/miniboss-white-wuchang.png',
            accent: '#4FD1C5',
          },
        ],
        altarSprite: './assets/stations/Summoning_Altar.png',
        vfxCircleSprite: './assets/effects/VFX_SummonAltar_GoldCircle.png',
      },
    ],
  },

  progressionSection: {
    eyebrow: 'PROGRESSION & DEFENSE',
    title: '9 Gear Tiers & Cultivation Defense Towers',
    subtitle:
      'Forge weapons and tools across 9 material tiers from Wood to Obsidian, and build a defensive line of Cultivation Towers around your stronghold.',
    gearHeading: '9-Tier Gear Progression',
    gearDescription:
      'From rough wooden tools to Obsidian blades forged for the darkest trials.',
    tierCounterPrefix: 'Tier',
    toolLabels: {
      sword: 'Sword',
      pickaxe: 'Pickaxe',
      axe: 'Axe',
    },
    tiers: [
      {
        id: 'wood',
        label: 'Wood',
        color: '#A16207',
        sword: './assets/tools/Sword_Wood.png',
        pickaxe: './assets/tools/Pickaxe_Wood.png',
        axe: './assets/tools/Axe_Wood.png',
      },
      {
        id: 'stone',
        label: 'Stone',
        color: '#9CA3AF',
        sword: './assets/tools/Sword_Stone.png',
        pickaxe: './assets/tools/Pickaxe_Stone.png',
        axe: './assets/tools/Axe_Stone.png',
      },
      {
        id: 'iron',
        label: 'Iron',
        color: '#CBD5E1',
        sword: './assets/tools/Sword_Iron.png',
        pickaxe: './assets/tools/Pickaxe_Iron.png',
        axe: './assets/tools/Axe_Iron.png',
      },
      {
        id: 'silver',
        label: 'Silver',
        color: '#E2E8F0',
        sword: './assets/tools/Sword_Silver.png',
        pickaxe: './assets/tools/Pickaxe_Silver.png',
        axe: './assets/tools/Axe_Silver.png',
      },
      {
        id: 'gold',
        label: 'Gold',
        color: '#EAB308',
        sword: './assets/tools/Sword_Gold.png',
        pickaxe: './assets/tools/Pickaxe_Gold.png',
        axe: './assets/tools/Axe_Gold.png',
      },
      {
        id: 'diamond',
        label: 'Diamond',
        color: '#38BDF8',
        sword: './assets/tools/Sword_Diamond.png',
        pickaxe: './assets/tools/Pickaxe_Diamond.png',
        axe: './assets/tools/Axe_Diamond.png',
      },
      {
        id: 'emerald',
        label: 'Emerald',
        color: '#10B981',
        sword: './assets/tools/Sword_Emerald.png',
        pickaxe: './assets/tools/Pickaxe_Emerald.png',
        axe: './assets/tools/Axe_Emerald.png',
      },
      {
        id: 'ruby',
        label: 'Ruby',
        color: '#F43F5E',
        sword: './assets/tools/Sword_Ruby.png',
        pickaxe: './assets/tools/Pickaxe_Ruby.png',
        axe: './assets/tools/Axe_Ruby.png',
      },
      {
        id: 'obsidian',
        label: 'Obsidian',
        color: '#C8282E',
        sword: './assets/tools/Sword_Obsidian.png',
        pickaxe: './assets/tools/Pickaxe_Obsidian.png',
        axe: './assets/tools/Axe_Obsidian.png',
      },
    ],
    towersHeading: 'Cultivation Defense Towers',
    offenseTowersTitle: 'Attack & Cannon Towers',
    supportTowersTitle: 'Special Support Towers',
    offenseTowers: [
      {
        id: 'wood-attack',
        name: 'Wood Attack Tower',
        tierLabel: 'Tier 1 · Wood',
        role: 'Your first line of defense guarding the stronghold through the early nights.',
        sprite: './assets/towers/Tower_WoodAttack.png',
        accentColor: '#A16207',
      },
      {
        id: 'iron-cannon',
        name: 'Iron Cannon Tower',
        tierLabel: 'Tier 3 · Iron',
        role: 'Heavy cannon fire that halts advancing monsters at your walls.',
        sprite: './assets/towers/Tower_IronCannon.png',
        accentColor: '#CBD5E1',
      },
      {
        id: 'gold-attack',
        name: 'Gold Attack Tower',
        tierLabel: 'Tier 5 · Gold',
        role: 'Holds the perimeter steady through relentless Blood Moon assaults.',
        sprite: './assets/towers/Tower_GoldAttack.png',
        accentColor: '#EAB308',
      },
      {
        id: 'diamond-cannon',
        name: 'Diamond Cannon Tower',
        tierLabel: 'Tier 6 · Diamond',
        role: 'Devastating blasts built to shatter ferocious mid-journey hordes.',
        sprite: './assets/towers/Tower_DiamondCannon.png',
        accentColor: '#38BDF8',
      },
      {
        id: 'ruby-attack',
        name: 'Ruby Attack Tower',
        tierLabel: 'Tier 8 · Ruby',
        role: 'Swift, high-impact firepower for a fortified stronghold.',
        sprite: './assets/towers/Tower_RubyAttack.png',
        accentColor: '#F43F5E',
      },
      {
        id: 'obsidian-cannon',
        name: 'Obsidian Cannon Tower',
        tierLabel: 'Tier 9 · Obsidian',
        role: 'The pinnacle of defensive might against the darkest waves.',
        sprite: './assets/towers/Tower_ObsidianCannon.png',
        accentColor: '#C8282E',
      },
    ],
    supportTowers: [
      {
        id: 'healing',
        name: 'Healing Tower',
        tierLabel: 'Recovery',
        role: 'Restores vitality right beside your defensive perimeter.',
        sprite: './assets/towers/Tower_Healing_Advanced.png',
        accentColor: '#4FD1C5',
      },
      {
        id: 'speed-down',
        name: 'Slow Tower',
        tierLabel: 'Control',
        role: 'Cripples the advance of night creatures closing in.',
        sprite: './assets/towers/Tower_SpeedDown_Advanced.png',
        accentColor: '#38BDF8',
      },
      {
        id: 'power-down',
        name: 'Weaken Tower',
        tierLabel: 'Debuff',
        role: 'Diminishes the strike power of foes assaulting your stronghold.',
        sprite: './assets/towers/Tower_PowerDown_Advanced.png',
        accentColor: '#D4A84B',
      },
    ],
  },

  gallerySection: {
    eyebrow: 'GALLERY',
    title: 'Moments in Dark Survival',
    subtitle:
      'Glimpses of campfire strongholds, perilous caverns, and skies lit by the Blood Moon.',
    placeholderLabel: 'Coming Soon',
  },

  specsSection: {
    eyebrow: 'SYSTEM REQUIREMENTS',
    title: 'Lightweight & Smooth on Windows PC',
    subtitle:
      'Carefully optimized to run smoothly across most modern Windows desktops and laptops.',
    forPlatformLabel: 'For PC Windows',
    specs: [
      {
        title: 'Minimum',
        badge: 'Minimum',
        highlightNote: 'Runs smoothly on everyday Windows laptops',
        rows: [
          { label: 'OS', value: 'Windows 10 / 11 (64-bit)' },
          { label: 'Processor', value: 'Intel Core i3 / AMD Ryzen 3 or equivalent' },
          { label: 'Memory', value: '4 GB RAM' },
          { label: 'Graphics', value: 'Integrated GPU with DirectX 11 support' },
          { label: 'Storage', value: '1 GB available space' },
        ],
      },
      {
        title: 'Recommended',
        badge: 'Recommended',
        highlightNote: 'Smooth performance in every battle',
        rows: [
          { label: 'OS', value: 'Windows 10 / 11 (64-bit)' },
          { label: 'Processor', value: 'Intel Core i5 / AMD Ryzen 5 or better' },
          { label: 'Memory', value: '8 GB RAM' },
          {
            label: 'Graphics',
            value: 'Intel Iris Xe / AMD Radeon Vega or DirectX 11/12 GPU',
          },
          { label: 'Storage', value: '2 GB SSD available space' },
        ],
      },
    ],
  },

  finalCta: {
    eyebrow: 'READY TO STEP INTO THE DARK?',
    title: 'Your Survival Journey Awaits',
    subtitle:
      'Build your stronghold, forge your gear, conquer 5 Great Dungeons, and face Jiuyou in the Purgatory Abyss.',
  },

  downloadModal: {
    title: 'Dark Survival Is Coming Soon',
    releaseNote:
      'Dark Survival is coming soon to Windows PC. The download link will open as soon as the official release is ready.',
    closeLabel: 'Close',
    platformLabel: 'Platform',
    platformValue: 'PC Windows',
    statusLabel: 'Status',
    statusText: 'Coming Soon',
  },

  footer: {
    credit: 'Developed by Angespur',
    rights: '© 2026 Angespur · Dark Survival',
  },
};
