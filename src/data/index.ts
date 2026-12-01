import type { Product } from '@/types';
import { products } from './catalog';

export * from './catalog';

const byId = new Map<string, Product>(products.map((p) => [p.id, p]));
export const productById = (id: string): Product | undefined => byId.get(id);
export const productsByIds = (ids: string[]): Product[] =>
  ids.map((id) => byId.get(id)).filter((p): p is Product => p !== undefined);

export const MAX_QTY = 10;
export const maxQtyFor = (id: string): number => {
  const p = byId.get(id);
  return p ? Math.max(0, Math.min(MAX_QTY, Math.floor(p.stock))) : 0;
};

export const promoBar = 'با پاوربانک‌های نمونه، همیشه شارژ باشید!';
export const quickLinks: { label: string; badge?: string; href: string }[] = [
  { label: 'خرید سازمانی', href: '' },
  { label: 'کارت هدیه', href: '' },
  { label: 'کالاهای استوک', badge: 'جدید', href: '' },
  { label: 'خرید اقساطی', href: '' },
  { label: 'خرید طلای دیجیتال', href: '' },
  { label: 'فروشنده شو', href: '' },
];
