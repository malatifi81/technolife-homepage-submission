import type { Product } from '@/types';
import { normalizeFa } from './format';

/** جستجوی چندکلمه‌ای (همه‌ی کلمه‌ها باید وجود داشته باشند)؛ تطابق از ابتدای نام با اولویت بالاتر */
export function searchProducts(products: Product[], query: string, limit = 8): Product[] {
  const tokens = normalizeFa(query).split(' ').filter(Boolean);
  if (tokens.length === 0) return [];
  const hits: { p: Product; score: number; i: number }[] = [];
  products.forEach((p, i) => {
    const name = normalizeFa(p.name);
    const hay = `${name} ${normalizeFa(p.group)}`;
    if (tokens.every((t) => hay.includes(t))) hits.push({ p, score: name.startsWith(tokens[0]) ? 0 : 1, i });
  });
  const available = (p: Product) => (p.stock > 0 ? 0 : 1);
  return hits
    .sort((a, b) => a.score - b.score || available(a.p) - available(b.p) || a.i - b.i)
    .slice(0, limit)
    .map((h) => h.p);
}
