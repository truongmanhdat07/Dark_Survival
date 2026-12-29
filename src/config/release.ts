export type ReleaseStatus = 'coming_soon' | 'available';

export interface ReleaseConfig {
  version: string;
  platform: string;
  status: ReleaseStatus;
  isReleased: boolean;
  downloadUrl: string | null;
  fileSize: string;
  releaseNote: string;
}

/**
 * Cấu hình bản phát hành chính thức của Dark Survival.
 * Khi build xong file cài đặt Windows (.exe), chỉ cần cập nhật:
 * - status: 'available'
 * - isReleased: true
 * - downloadUrl: '<URL tải trực tiếp>'
 * - fileSize: '<dung lượng thực tế>'
 */
export const RELEASE_CONFIG: ReleaseConfig = {
  version: 'v1.0',
  platform: 'PC Windows',
  status: 'coming_soon',
  isReleased: false,
  downloadUrl: null,
  fileSize: '',
  releaseNote:
    'Dark Survival sẽ sớm ra mắt trên PC Windows. Đường dẫn tải game sẽ được mở ngay khi phát hành chính thức.',
};
