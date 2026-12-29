import type { SiteContent } from './types';

export const CONTENT_VI: SiteContent = {
  meta: {
    title: 'Dark Survival — Thế Giới Sinh Tồn Hắc Ám | Angespur',
    description:
      'Khi bóng tối nuốt chửng thế giới, căn cứ là ranh giới duy nhất của sự sống. Chinh phục 5 Hang Động Lớn và thách thức Đấu Trường Luyện Ngục.',
  },

  a11y: {
    logoAriaLabel: 'Dark Survival — Về đầu trang',
    mainNavAriaLabel: 'Điều hướng chính',
    mobileNavAriaLabel: 'Điều hướng di động',
    openMenuLabel: 'Mở menu',
    closeMenuLabel: 'Đóng menu',
    langToggleLabel: 'Chọn ngôn ngữ hiển thị',
    biomeTabsAriaLabel: 'Danh sách 5 vùng đất và Đấu Trường Luyện Ngục',
    gearTabsAriaLabel: 'Chọn bậc vật liệu trang bị từ 1 đến 9',
    playerAlt: 'Nhân vật người sống sót trong Dark Survival',
    zoomImagePrefix: 'Phóng to ảnh',
    closeLightboxLabel: 'Đóng xem ảnh',
    closeModalLabel: 'Đóng thông báo',
  },

  brand: {
    name: 'Dark Survival',
    studio: 'Angespur',
    copyrightYear: '2026',
  },

  nav: [
    { label: 'Cốt Truyện', href: '#cot-truyen' },
    { label: 'Thế Giới & Boss', href: '#the-gioi-boss' },
    { label: 'Trang Bị & Tháp', href: '#trang-bi-thap' },
    { label: 'Thư Viện', href: '#thu-vien' },
    { label: 'Cấu Hình', href: '#cau-hinh' },
  ],

  navCta: 'Tải Game',

  hero: {
    srOnlyTitle: 'Dark Survival — Thế Giới Sinh Tồn Hắc Ám',
    tagline:
      'Khi bóng tối nuốt chửng thế giới, căn cứ là ranh giới duy nhất của sự sống. Chinh phục 5 Hang Động Lớn và thách thức Đấu Trường Luyện Ngục.',
    primaryCtaAvailable: 'Tải Game',
    primaryCtaComingSoon: 'Sắp Ra Mắt',
    secondaryCta: 'Khám Phá Thế Giới',
    stats: [
      { label: 'Thế Giới', value: '5 Vùng Đất Hắc Ám' },
      { label: 'Hầm Ngục', value: '5 Hang Động Lớn' },
      { label: 'Tiến Cấp', value: '9 Bậc Trang Bị & Tháp' },
      { label: 'Thử Thách Cuối', value: 'Đấu Trường Luyện Ngục' },
    ],
  },

  storySection: {
    eyebrow: 'HÀNH TRÌNH SINH TỒN',
    title: 'Dựng Căn Cứ. Thủ Huyết Nguyệt. Khai Cổng Luyện Ngục.',
    subtitle:
      'Giữa vùng đất u ám không khoan nhượng, mỗi khoảnh khắc ban ngày đều là bước chuẩn bị sống còn trước bóng tối sắp ập đến.',
    cards: [
      {
        id: 'day-build',
        title: 'Xây Dựng Căn Cứ Ban Ngày',
        subtitle: 'Khai Phá · Chế Tạo',
        description:
          'Thu thập tài nguyên, thắp lửa giữ ấm, chế tạo trang bị và dựng nên pháo đài vững chãi trước khi bóng tối buông xuống.',
        accent: 'gold',
        icons: [
          { src: './assets/stations/campfire.png', alt: 'Bếp Lửa' },
          { src: './assets/stations/Worktable.png', alt: 'Bàn Chế Tạo' },
          { src: './assets/stations/Purifier_Advanced.png', alt: 'Máy Lọc Nước' },
        ],
      },
      {
        id: 'stats-weather',
        title: 'Chống Chọi Thiên Nhiên Khắc Nghiệt',
        subtitle: 'Sinh Tồn · Thiên Tai',
        description:
          'Giữ vững sinh lực trước cái đói, cơn khát và nhiệt độ khắc nghiệt khi bầu trời bất chợt đổ mưa, bão tuyết, sấm sét hay mưa thiên thạch.',
        accent: 'jade',
        icons: [
          { src: './assets/ui/Icon_Stat_HP.png', alt: 'Sinh lực' },
          { src: './assets/ui/Icon_Stat_Hunger.png', alt: 'Đói' },
          { src: './assets/ui/Icon_Stat_Water.png', alt: 'Khát' },
          { src: './assets/ui/Icon_Stat_Temperature.png', alt: 'Nhiệt độ' },
          { src: './assets/ui/Icon_Weather_Rain.png', alt: 'Mưa' },
          { src: './assets/ui/Icon_Weather_Snow.png', alt: 'Bão tuyết' },
          { src: './assets/ui/Icon_Weather_Meteor.png', alt: 'Mưa thiên thạch' },
        ],
      },
      {
        id: 'blood-moon',
        title: 'Phòng Thủ Đêm Huyết Nguyệt',
        subtitle: 'Bóng Đêm · Huyết Nguyệt',
        description:
          'Khi màn đêm buông xuống và ánh Trăng Huyết Nguyệt dâng cao, vô số quái vật kéo về căn cứ. Hệ thống Tháp Tu Tiên là phòng tuyến cuối cùng của bạn.',
        accent: 'crimson',
        icons: [
          { src: './assets/ui/Icon_BloodMoon.png', alt: 'Đêm Huyết Nguyệt' },
          { src: './assets/towers/Tower_GoldAttack.png', alt: 'Tháp Tấn Công' },
          { src: './assets/towers/Tower_Healing_Advanced.png', alt: 'Tháp Hồi Máu' },
        ],
      },
      {
        id: 'full-moon-ritual',
        title: 'Nghi Thức Đêm Trăng Rằm',
        subtitle: 'Cổ Bia · Nghi Thức',
        description:
          'Đứng trước Cổ Bia Mắt Vực Thẳm dưới ánh trăng tròn, đánh thức nghi thức cổ xưa để mở ra cánh cổng bước vào Đấu Trường Luyện Ngục.',
        accent: 'gold',
        icons: [
          { src: './assets/ui/Icon_FullMoon.png', alt: 'Trăng Rằm' },
          { src: './assets/effects/VFX_SummonAltar_GoldCircle.png', alt: 'Trận Pháp Cổ' },
        ],
        featuredImage: {
          src: './assets/stations/Summoning_Altar.png',
          alt: 'Cổ Bia Mắt Vực Thẳm',
        },
      },
    ],
  },

  worldSection: {
    eyebrow: 'THẾ GIỚI HẮC ÁM',
    title: '5 Vùng Đất, 5 Hang Động Lớn & Đấu Trường Luyện Ngục',
    subtitle:
      'Mỗi vùng đất ẩn giấu một hang động nguy hiểm cùng kẻ canh giữ đáng gờm. Chiếm lấy 5 chiếc chìa khóa cổ để chạm tới bí mật sâu nhất của vực thẳm.',
    bossKeyLabel: 'Chìa Khóa Boss',
    altarCard: {
      eyebrow: 'Nghi Thức Trăng Rằm',
      title: 'Cổ Bia Mắt Vực Thẳm',
      description:
        'Nơi khởi động nghi thức cổ xưa dưới ánh trăng tròn, khai mở cánh cổng bước vào Luyện Ngục.',
    },
    biomes: [
      {
        id: 'plains',
        tabLabel: 'Đồng Bằng',
        biomeName: 'Đồng Bằng',
        accentColor: '#65A30D',
        bossName: 'Giant Worm',
        bossTitle: 'Kẻ Canh Giữ Hang Động Đồng Bằng',
        bossSprite: './assets/bosses/boss-giant-worm.png',
        keyName: 'Earthmaw Key',
        keyIcon: './assets/keys/BossKey_Plains.png',
        caveSummary:
          'Ẩn sâu dưới lớp đất Đồng Bằng là hang ổ tối tăm của Giant Worm — kẻ trồi lên từ lòng đất nuốt chửng mọi bước chân xâm nhập.',
        highlights: [
          'Cửa ngõ mở đầu hành trình chinh phục 5 Hang Động Lớn.',
          'Chạy đua với hiểm họa sập hang giữa những rung chấn từ lòng đất.',
        ],
      },
      {
        id: 'jungle',
        tabLabel: 'Rừng Độc',
        biomeName: 'Rừng Độc',
        accentColor: '#10B981',
        bossName: 'Giant Snake',
        bossTitle: 'Kẻ Canh Giữ Hang Động Rừng Độc',
        bossSprite: './assets/bosses/boss-giant-snake.png',
        keyName: 'Blackgold Key',
        keyIcon: './assets/keys/BossKey_Jungle.png',
        caveSummary:
          'Giữa rừng sâu chướng khí, hang động ẩm ướt là lãnh địa của Giant Snake với thân hình khổng lồ và những đòn phục kích chí mạng.',
        highlights: [
          'Bóng tối và độc khí bao phủ khắp lối đi sâu trong rừng.',
          'Hạ gục Giant Snake để đoạt lấy Blackgold Key.',
        ],
      },
      {
        id: 'desert',
        tabLabel: 'Sa Mạc Cổ',
        biomeName: 'Sa Mạc Cổ',
        accentColor: '#D97706',
        bossName: 'Skeleton Dragon',
        bossTitle: 'Kẻ Canh Giữ Hang Động Sa Mạc Cổ',
        bossSprite: './assets/bosses/boss-skeleton-dragon.png',
        keyName: 'Netherbone Key',
        keyIcon: './assets/keys/BossKey_Desert.png',
        caveSummary:
          'Bên dưới lớp cát bỏng của Sa Mạc Cổ là lăng mộ hoang tàn nơi Skeleton Dragon canh giữ chiếc chìa khóa cổ xưa.',
        highlights: [
          'Cái nóng khô khốc và di tích cổ vây quanh vùng đất chết.',
          'Đánh bại Skeleton Dragon để chiếm giữ Netherbone Key.',
        ],
      },
      {
        id: 'snow',
        tabLabel: 'Băng Tuyết',
        biomeName: 'Băng Tuyết',
        accentColor: '#38BDF8',
        bossName: 'Giant Spider',
        bossTitle: 'Kẻ Canh Giữ Hang Động Băng Tuyết',
        bossSprite: './assets/bosses/boss-giant-spider.png',
        keyName: 'Frostbone Key',
        keyIcon: './assets/keys/BossKey_Snow.png',
        caveSummary:
          'Trong hang băng giá rét tận xương, Giant Spider giăng bẫy trong tĩnh lặng chờ đợi những kẻ sống sót lạc lối.',
        highlights: [
          'Giá rét khắc nghiệt thử thách từng hơi thở giữa vùng băng tuyết.',
          'Vượt qua Giant Spider để thu về Frostbone Key.',
        ],
      },
      {
        id: 'volcano',
        tabLabel: 'Núi Lửa',
        biomeName: 'Núi Lửa',
        accentColor: '#EA580C',
        bossName: 'Red Dragon',
        bossTitle: 'Kẻ Canh Giữ Hang Động Núi Lửa',
        bossSprite: './assets/bosses/boss-red-dragon.png',
        keyName: 'Crimson Wyrm Key',
        keyIcon: './assets/keys/BossKey_Volcano.png',
        caveSummary:
          'Lòng núi lửa cuộn trào dung nham là sào huyệt của Red Dragon — thử thách khốc liệt nhất trong 5 Hang Động Lớn.',
        highlights: [
          'Sức nóng thiêu đốt cùng những đòn hỏa diễm dữ dội.',
          'Chiếm lấy Crimson Wyrm Key để hoàn thiện hành trình săn khóa.',
        ],
      },
      {
        id: 'abyss',
        tabLabel: 'Đấu Trường Luyện Ngục',
        biomeName: 'Đấu Trường Luyện Ngục',
        accentColor: '#DC2626',
        isAbyss: true,
        bossName: 'Cửu U',
        bossTitle: 'Chúa Tể Luyện Ngục',
        bossSprite: './assets/bosses/boss-cuu-u.png',
        caveSummary:
          'Sau cánh cổng mở ra từ Cổ Bia Mắt Vực Thẳm là Đấu Trường Luyện Ngục — nơi bóng tối ngự trị và không có đường lui.',
        highlights: [
          'Đối đầu Cửu U cùng hai hộ vệ Hắc Vô Thường và Bạch Vô Thường.',
          'Trận chiến tối thượng định đoạt số phận của kẻ sống sót.',
        ],
        guardians: [
          {
            name: 'Hắc Vô Thường',
            role: 'Hộ Vệ Luyện Ngục',
            sprite: './assets/bosses/miniboss-black-wuchang.png',
            accent: '#C8282E',
          },
          {
            name: 'Bạch Vô Thường',
            role: 'Hộ Vệ Luyện Ngục',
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
    eyebrow: 'TIẾN CẤP & PHÒNG THỦ',
    title: '9 Bậc Trang Bị & Tháp Phòng Thủ Tu Tiên',
    subtitle:
      'Rèn giũa vũ khí qua 9 bậc vật liệu từ Gỗ đến Hắc Diện Thạch, đồng thời xây dựng phòng tuyến Tháp Tu Tiên bảo vệ căn cứ.',
    gearHeading: 'Hệ Thống 9 Bậc Trang Bị',
    gearDescription:
      'Từ những công cụ gỗ thô sơ đến lưỡi kiếm Hắc Diện Thạch mang sức mạnh tối thượng.',
    tierCounterPrefix: 'Bậc',
    toolLabels: {
      sword: 'Kiếm',
      pickaxe: 'Cúp',
      axe: 'Rìu',
    },
    tiers: [
      {
        id: 'wood',
        label: 'Gỗ',
        color: '#A16207',
        sword: './assets/tools/Sword_Wood.png',
        pickaxe: './assets/tools/Pickaxe_Wood.png',
        axe: './assets/tools/Axe_Wood.png',
      },
      {
        id: 'stone',
        label: 'Đá',
        color: '#9CA3AF',
        sword: './assets/tools/Sword_Stone.png',
        pickaxe: './assets/tools/Pickaxe_Stone.png',
        axe: './assets/tools/Axe_Stone.png',
      },
      {
        id: 'iron',
        label: 'Sắt',
        color: '#CBD5E1',
        sword: './assets/tools/Sword_Iron.png',
        pickaxe: './assets/tools/Pickaxe_Iron.png',
        axe: './assets/tools/Axe_Iron.png',
      },
      {
        id: 'silver',
        label: 'Bạc',
        color: '#E2E8F0',
        sword: './assets/tools/Sword_Silver.png',
        pickaxe: './assets/tools/Pickaxe_Silver.png',
        axe: './assets/tools/Axe_Silver.png',
      },
      {
        id: 'gold',
        label: 'Vàng',
        color: '#EAB308',
        sword: './assets/tools/Sword_Gold.png',
        pickaxe: './assets/tools/Pickaxe_Gold.png',
        axe: './assets/tools/Axe_Gold.png',
      },
      {
        id: 'diamond',
        label: 'Kim Cương',
        color: '#38BDF8',
        sword: './assets/tools/Sword_Diamond.png',
        pickaxe: './assets/tools/Pickaxe_Diamond.png',
        axe: './assets/tools/Axe_Diamond.png',
      },
      {
        id: 'emerald',
        label: 'Ngọc Lục Bảo',
        color: '#10B981',
        sword: './assets/tools/Sword_Emerald.png',
        pickaxe: './assets/tools/Pickaxe_Emerald.png',
        axe: './assets/tools/Axe_Emerald.png',
      },
      {
        id: 'ruby',
        label: 'Hồng Ngọc',
        color: '#F43F5E',
        sword: './assets/tools/Sword_Ruby.png',
        pickaxe: './assets/tools/Pickaxe_Ruby.png',
        axe: './assets/tools/Axe_Ruby.png',
      },
      {
        id: 'obsidian',
        label: 'Hắc Diện Thạch',
        color: '#C8282E',
        sword: './assets/tools/Sword_Obsidian.png',
        pickaxe: './assets/tools/Pickaxe_Obsidian.png',
        axe: './assets/tools/Axe_Obsidian.png',
      },
    ],
    towersHeading: 'Tháp Phòng Thủ Tu Tiên',
    offenseTowersTitle: 'Tháp Tấn Công & Tháp Pháo',
    supportTowersTitle: 'Tháp Hỗ Trợ Đặc Biệt',
    offenseTowers: [
      {
        id: 'wood-attack',
        name: 'Tháp Tấn Công Gỗ',
        tierLabel: 'Bậc 1 · Gỗ',
        role: 'Phòng tuyến khởi đầu bảo vệ căn cứ trong những đêm đầu tiên.',
        sprite: './assets/towers/Tower_WoodAttack.png',
        accentColor: '#A16207',
      },
      {
        id: 'iron-cannon',
        name: 'Tháp Pháo Sắt',
        tierLabel: 'Bậc 3 · Sắt',
        role: 'Hỏa lực pháo kích chặn đứng bầy quái áp sát tường thành.',
        sprite: './assets/towers/Tower_IronCannon.png',
        accentColor: '#CBD5E1',
      },
      {
        id: 'gold-attack',
        name: 'Tháp Tấn Công Vàng',
        tierLabel: 'Bậc 5 · Vàng',
        role: 'Giữ vững phòng tuyến trước những đêm Huyết Nguyệt dữ dội.',
        sprite: './assets/towers/Tower_GoldAttack.png',
        accentColor: '#EAB308',
      },
      {
        id: 'diamond-cannon',
        name: 'Tháp Pháo Kim Cương',
        tierLabel: 'Bậc 6 · Kim Cương',
        role: 'Uy lực vượt trội đẩy lùi đàn quái vật hung hãn giữa hành trình.',
        sprite: './assets/towers/Tower_DiamondCannon.png',
        accentColor: '#38BDF8',
      },
      {
        id: 'ruby-attack',
        name: 'Tháp Tấn Công Hồng Ngọc',
        tierLabel: 'Bậc 8 · Hồng Ngọc',
        role: 'Tốc độ và sức công phá cao cho pháo đài kiên cố.',
        sprite: './assets/towers/Tower_RubyAttack.png',
        accentColor: '#F43F5E',
      },
      {
        id: 'obsidian-cannon',
        name: 'Tháp Pháo Hắc Diện Thạch',
        tierLabel: 'Bậc 9 · Hắc Diện Thạch',
        role: 'Đỉnh cao hỏa lực phòng thủ trước mọi làn sóng bóng tối.',
        sprite: './assets/towers/Tower_ObsidianCannon.png',
        accentColor: '#C8282E',
      },
    ],
    supportTowers: [
      {
        id: 'healing',
        name: 'Tháp Hồi Máu',
        tierLabel: 'Hồi Phục',
        role: 'Phục hồi sinh lực ngay tại khu vực phòng thủ.',
        sprite: './assets/towers/Tower_Healing_Advanced.png',
        accentColor: '#4FD1C5',
      },
      {
        id: 'speed-down',
        name: 'Tháp Làm Chậm',
        tierLabel: 'Khống Chế',
        role: 'Kìm hãm bước tiến của bầy quái đêm đang tràn tới.',
        sprite: './assets/towers/Tower_SpeedDown_Advanced.png',
        accentColor: '#38BDF8',
      },
      {
        id: 'power-down',
        name: 'Tháp Giảm Sức Mạnh Địch',
        tierLabel: 'Suy Yếu',
        role: 'Làm suy yếu sức tấn công của kẻ thù áp sát căn cứ.',
        sprite: './assets/towers/Tower_PowerDown_Advanced.png',
        accentColor: '#D4A84B',
      },
    ],
  },

  gallerySection: {
    eyebrow: 'THƯ VIỆN HÌNH ẢNH',
    title: 'Khoảnh Khắc Trong Dark Survival',
    subtitle:
      'Những lát cắt giữa ánh lửa căn cứ, hang động sâu thẳm và bầu trời Đêm Huyết Nguyệt.',
    placeholderLabel: 'Sắp Công Bố',
  },

  specsSection: {
    eyebrow: 'CẤU HÌNH HỆ THỐNG',
    title: 'Nhẹ Nhàng & Mượt Mà Trên PC Windows',
    subtitle:
      'Tối ưu gọn nhẹ để bạn dễ dàng trải nghiệm trên hầu hết máy tính và laptop Windows hiện nay.',
    forPlatformLabel: 'Dành cho PC Windows',
    specs: [
      {
        title: 'Cấu Hình Tối Thiểu',
        badge: 'Tối Thiểu',
        highlightNote: 'Chạy ổn định trên laptop Windows phổ thông',
        rows: [
          { label: 'Hệ điều hành', value: 'Windows 10 / 11 (64-bit)' },
          { label: 'Vi xử lý (CPU)', value: 'Intel Core i3 / AMD Ryzen 3 trở lên' },
          { label: 'Bộ nhớ (RAM)', value: '4 GB RAM' },
          { label: 'Đồ họa (GPU)', value: 'Card đồ họa tích hợp hỗ trợ DirectX 11' },
          { label: 'Dung lượng trống', value: '1 GB' },
        ],
      },
      {
        title: 'Cấu Hình Khuyến Nghị',
        badge: 'Khuyến Nghị',
        highlightNote: 'Trải nghiệm mượt mà trong mọi trận chiến',
        rows: [
          { label: 'Hệ điều hành', value: 'Windows 10 / 11 (64-bit)' },
          { label: 'Vi xử lý (CPU)', value: 'Intel Core i5 / AMD Ryzen 5 trở lên' },
          { label: 'Bộ nhớ (RAM)', value: '8 GB RAM' },
          {
            label: 'Đồ họa (GPU)',
            value: 'Intel Iris Xe / AMD Radeon Vega hoặc GPU rời DirectX 11/12',
          },
          { label: 'Dung lượng trống', value: '2 GB SSD' },
        ],
      },
    ],
  },

  finalCta: {
    eyebrow: 'SẴN SÀNG BƯỚC VÀO BÓNG TỐI?',
    title: 'Hành Trình Sinh Tồn Đang Chờ Phía Trước',
    subtitle:
      'Dựng căn cứ, tôi luyện trang bị, chinh phục 5 Hang Động Lớn và đối mặt với Cửu U tại Đấu Trường Luyện Ngục.',
  },

  downloadModal: {
    title: 'Dark Survival Sắp Ra Mắt',
    releaseNote:
      'Dark Survival sẽ sớm ra mắt trên PC Windows. Đường dẫn tải game sẽ được mở ngay khi phát hành chính thức.',
    closeLabel: 'Đóng',
    platformLabel: 'Nền tảng',
    platformValue: 'PC Windows',
    statusLabel: 'Trạng thái',
    statusText: 'Sắp Ra Mắt',
  },

  footer: {
    credit: 'Phát triển bởi Angespur',
    rights: '© 2026 Angespur · Dark Survival',
  },
};
