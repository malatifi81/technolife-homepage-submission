import { formatNumber } from './format';

/** پیام صفحه‌خوان؛ شامل تعداد تا افزودن‌های پیاپی یک کالا متن متفاوت بدهند و دوباره خوانده شوند */
export function addedMessage(name: string, qty: number): string {
  return `«${name}» به سبد خرید اضافه شد؛ تعداد: ${formatNumber(qty)}`;
}
