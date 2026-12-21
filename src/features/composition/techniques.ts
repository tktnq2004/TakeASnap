/**
 * Kỹ thuật bố cục chọn được trên Camera (business-flow §6.2, design.md §6.15). Lưới 3×3 / 4×4 là
 * hai dòng của bảng Bố cục (gộp lại sau phiếu Phase 5 lần 2: lưới chồng lớp bố cục rối mắt).
 * Dữ liệu thuần, test được trong Jest.
 */

export type TechniqueId =
  'off' | 'grid' | 'grid4' | 'thirds' | 'center' | 'fill' | 'low' | 'selfie' | 'group';

/** Thứ tự các dòng trong bảng Bố cục. "Tự chọn" (Phase 5b) sẽ đứng đầu khi qua cổng. */
export const TECHNIQUES: readonly TechniqueId[] = [
  'off',
  'grid',
  'grid4',
  'thirds',
  'center',
  'fill',
  'low',
  'selfie',
  'group',
];

export const isTechnique = (v: unknown): v is TechniqueId =>
  typeof v === 'string' && (TECHNIQUES as readonly string[]).includes(v);

/**
 * Camera đang dùng hợp với kỹ thuật: Selfie cần camera trước, Góc thấp cần camera sau. Sai camera thì
 * không chạy hướng dẫn, viên gợi ý nhắc đổi camera.
 */
export const cameraFits = (t: TechniqueId, front: boolean) =>
  t === 'selfie' ? front : t === 'low' ? !front : true;

/**
 * Chọn một bố cục (bảng Bố cục hoặc "Chụp thử" của thẻ học): Selfie trên camera sau thì tự đổi sang
 * camera trước, hướng dẫn bắt đầu khi đổi xong; còn lại bắt đầu hướng dẫn ngay (sai camera, như Góc
 * thấp trên camera trước, thì không chạy, viên gợi ý nhắc đổi camera).
 */
export const pickAction = (t: TechniqueId, front: boolean): 'switch' | 'guide' =>
  t === 'selfie' && !front ? 'switch' : 'guide';

/**
 * Vừa đổi camera (`front`: camera mới là camera trước): chạy lại hướng dẫn khi đang hướng dẫn trước
 * lúc đổi (người dùng chưa dừng), mọi bố cục như nhau; Góc thấp / Selfie thì cả khi chưa chạy (vừa
 * đổi sang đúng camera của bố cục). Camera mới sai với bố cục thì không.
 */
export const guideAfterFlip = (t: TechniqueId, front: boolean, guiding: boolean) =>
  (guiding || t === 'low' || t === 'selfie') && cameraFits(t, front);

/**
 * Bố cục dùng được khung ngang (phiếu Phase 5b lần 18, bước 2; Ở giữa thêm sau lần 19; Lấp đầy thêm
 * ở spec bước D, mô phỏng khung ngang 4:3 Đạt và tự dừng không tệ hơn khung dọc): lưới, 1/3, Ở giữa,
 * Lấp đầy, nhóm. Góc thấp, Selfie chỉ khung dọc. Chỉ camera sau (camera trước có soi gương, chưa
 * thử).
 */
export const landscapeOk = (t: TechniqueId) =>
  t === 'grid' ||
  t === 'grid4' ||
  t === 'thirds' ||
  t === 'center' ||
  t === 'fill' ||
  t === 'group';
