/**
 * گرادیان تیره‌ی بنر با دایره‌های تزئینی؛ متن سفید روی همه‌ی رنگ‌مایه‌ها (حتی زیر دایره‌ی ۸٪ سفید)
 * کنتراست ≥ ۴٫۵ دارد (بدترین حالت محاسبه‌شده ۴٫۷۷:۱).
 */
export const bannerBackground = (hue: number): string =>
  [
    'radial-gradient(circle at 10% 50%, rgba(255, 255, 255, 0.08) 0 24%, transparent 25%)',
    'radial-gradient(circle at 22% 20%, rgba(255, 255, 255, 0.06) 0 10%, transparent 11%)',
    `linear-gradient(135deg, hsl(${hue} 55% 16%), hsl(${(hue + 35) % 360} 60% 26%))`,
  ].join(', ');

export const softBackground = (hue: number): string =>
  `linear-gradient(145deg, hsl(${hue} 70% 95%), hsl(${hue} 60% 86%))`;
