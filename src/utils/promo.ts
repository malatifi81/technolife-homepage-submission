import type { Product } from '@/types';

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

export const startOfUtcDay = (t: number): number => Math.floor(t / DAY) * DAY;

/** مهلت مؤثر: مهلت غلتان (دمو) یا مهلت مطلق */
export function deadlineOf(p: Product, now: number): number | null {
  return p.rollingHours !== undefined ? startOfUtcDay(now) + p.rollingHours * HOUR : p.deadline;
}

/** آیا تخفیف محصول در لحظه‌ی now هنوز معتبر است؟ */
export function isPromoActive(p: Product, now: number): boolean {
  if (!(p.salePrice < p.price)) return false;
  const deadline = deadlineOf(p, now);
  return p.permanent || deadline === null || now < deadline;
}

export function effectivePrice(p: Product, now: number): number {
  return isPromoActive(p, now) ? p.salePrice : p.price;
}

/** نزدیک‌ترین مهلت منقضی‌نشده میان محصولات، یا null اگر همه منقضی شده‌اند */
export function earliestDeadline(products: Product[], now: number): number | null {
  const list = products
    .filter((p) => !p.permanent)
    .map((p) => deadlineOf(p, now))
    .filter((d): d is number => d !== null && d > now);
  return list.length ? Math.min(...list) : null;
}
