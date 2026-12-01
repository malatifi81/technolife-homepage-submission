const nf = new Intl.NumberFormat('fa-IR');

export function toInt(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.trunc(value) : fallback;
}

export function formatPrice(value: number): string {
  return nf.format(Math.max(0, toInt(value)));
}

export function formatNumber(value: number): string {
  return nf.format(toInt(value));
}

/** درصد تخفیف از روی قیمت اصلی و قیمت فروش؛ همیشه در بازه‌ی ۰ تا ۱۰۰ */
export function percentOff(price: number, sale: number): number {
  if (!(price > 0) || !Number.isFinite(sale) || sale < 0 || sale >= price) return 0;
  return Math.min(100, Math.max(0, Math.round((1 - sale / price) * 100)));
}

/** نرمال‌سازی متن فارسی برای جستجو: ی/ک عربی، ارقام، نیم‌فاصله، اعراب و کشیده */
export function normalizeFa(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0640]/g, '')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim();
}

export interface Countdown {
  h: string;
  m: string;
  s: string;
  expired: boolean;
}

export function countdown(msLeft: number): Countdown {
  const total = Math.max(0, Math.floor(Number.isFinite(msLeft) ? msLeft / 1000 : 0));
  const two = (n: number) => (n < 10 ? '۰' : '') + nf.format(n);
  return {
    h: two(Math.floor(total / 3600)),
    m: two(Math.floor((total % 3600) / 60)),
    s: two(total % 60),
    expired: total === 0,
  };
}
