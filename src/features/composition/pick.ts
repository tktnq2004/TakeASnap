/**
 * Bố cục chọn từ ngoài Camera ("Chụp thử" của thẻ học): Camera nhận lại khi quay về và làm như chọn
 * trong bảng Bố cục (Selfie trên camera sau thì đổi camera trước, rồi hướng dẫn). Dữ liệu thuần.
 */
import type { TechniqueId } from './techniques';

let pending: TechniqueId | null = null;

/** Ghi bố cục vừa chọn để Camera làm tiếp khi được mở lại. */
export function requestPick(t: TechniqueId) {
  pending = t;
}

/** Lấy (và xoá) bố cục đang chờ, null khi không có. */
export function takePick(): TechniqueId | null {
  const t = pending;
  pending = null;
  return t;
}
