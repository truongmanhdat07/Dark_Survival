export interface LocalizedText {
  vi: string;
  en: string;
}

export interface GalleryVideoConfig {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  videoSrc: string | null;
  youtubeId: string | null;
  posterSrc: string | null;
}

export interface GallerySlot {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  expectedFilename: string;
  imageSrc: string | null;
}

/**
 * Video giới thiệu ở slide đầu tiên (Kiểu A — App Store × Steam).
 * Dùng `videoSrc` cho file `.mp4` ngắn tự phát hoặc `youtubeId` cho trailer YouTube.
 */
export const GALLERY_VIDEO: GalleryVideoConfig = {
  id: 'official-trailer',
  title: {
    vi: 'Trailer Chính Thức',
    en: 'Official Trailer',
  },
  caption: {
    vi: 'Bước vào thế giới Dark Survival: dựng căn cứ ban ngày, thủ Đêm Huyết Nguyệt và khai mở Đấu Trường Luyện Ngục.',
    en: 'Step into Dark Survival: fortify your stronghold by day, survive the Blood Moon, and unseal the Purgatory Abyss.',
  },
  videoSrc: null,
  youtubeId: null,
  posterSrc: null,
};

/**
 * 6 slot ảnh chụp in-game tỷ lệ 16:9.
 * Khi có ảnh chụp thật, đặt file vào `public/assets/gallery/<tên-file>.png`
 * và cập nhật `imageSrc: './assets/gallery/<tên-file>.png'`.
 */
export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: 'day-base',
    title: {
      vi: 'Căn Cứ Ban Ngày',
      en: 'Daylight Stronghold',
    },
    caption: {
      vi: 'Dựng pháo đài vững chãi và chuẩn bị mọi tài nguyên sinh tồn trước khi bóng tối buông xuống.',
      en: 'Fortify your stronghold and gather vital supplies before darkness descends.',
    },
    expectedFilename: 'day-base.png',
    imageSrc: null,
  },
  {
    id: 'blood-moon',
    title: {
      vi: 'Đêm Huyết Nguyệt',
      en: 'Blood Moon Night',
    },
    caption: {
      vi: 'Bầu trời nhuốm đỏ dưới ánh Trăng Huyết Nguyệt khi làn sóng quái vật từ màn đêm tràn về.',
      en: 'Crimson skies rise beneath the Blood Moon as relentless waves of monsters close in.',
    },
    expectedFilename: 'blood-moon.png',
    imageSrc: null,
  },
  {
    id: 'cave-raid',
    title: {
      vi: 'Đột Kích Hang Động Lớn',
      en: 'Great Dungeon Raid',
    },
    caption: {
      vi: 'Tiến sâu vào 5 hang động hiểm trở, săn lùng những kẻ canh giữ cổ xưa trước hiểm họa sập hang.',
      en: 'Descend into 5 perilous dungeons and hunt their ancient guardians before the tunnels collapse.',
    },
    expectedFilename: 'cave-raid.png',
    imageSrc: null,
  },
  {
    id: 'altar-ritual',
    title: {
      vi: 'Nghi Thức Cổ Bia',
      en: 'The Altar Ritual',
    },
    caption: {
      vi: 'Đánh thức Cổ Bia Mắt Vực Thẳm dưới ánh trăng tròn để khai mở cánh cổng dẫn vào Luyện Ngục.',
      en: 'Awaken the Summoning Altar beneath the full moon to unseal the gate to the Purgatory Abyss.',
    },
    expectedFilename: 'altar-ritual.png',
    imageSrc: null,
  },
  {
    id: 'cuu-u-arena',
    title: {
      vi: 'Đấu Trường Luyện Ngục',
      en: 'The Purgatory Abyss',
    },
    caption: {
      vi: 'Bước qua cánh cổng vực thẳm để đối mặt Cửu U cùng Hắc Vô Thường và Bạch Vô Thường.',
      en: 'Step through the abyssal gate to confront Jiuyou alongside Black Wuchang and White Wuchang.',
    },
    expectedFilename: 'cuu-u-arena.png',
    imageSrc: null,
  },
  {
    id: 'cultivation-towers',
    title: {
      vi: 'Hệ Thống Tháp Tu Tiên',
      en: 'Cultivation Defense Towers',
    },
    caption: {
      vi: 'Dựng phòng tuyến kiên cố kết hợp tháp tấn công, tháp pháo và những ngọn tháp hỗ trợ đặc biệt.',
      en: 'Combine attack towers, cannons, and special support towers into an unyielding defense.',
    },
    expectedFilename: 'cultivation-towers.png',
    imageSrc: null,
  },
];

export const HAS_GALLERY_MEDIA =
  Boolean(GALLERY_VIDEO.videoSrc || GALLERY_VIDEO.youtubeId) ||
  GALLERY_SLOTS.some((s) => Boolean(s.imageSrc));

export const HAS_GALLERY_IMAGES = HAS_GALLERY_MEDIA;
