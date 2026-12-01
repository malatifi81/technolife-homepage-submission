import { describe, expect, it } from 'vitest';
import { searchProducts } from '@/utils/search';
import type { Product } from '@/types';

const mk = (id: string, name: string, group = ''): Product => ({
  id,
  code: id,
  name,
  price: 100,
  salePrice: 100,
  stock: 5,
  group,
  deadline: null,
  permanent: false,
  color: null,
  hue: 0,
});
const list = [
  mk('a', 'گوشی سامسونگ مدل A56'),
  mk('b', 'لپ تاپ ایسوس'),
  mk('c', 'قاب گوشی سامسونگ'),
  mk('d', 'هندزفری', 'تکنو تایم'),
];

describe('searchProducts', () => {
  it('returns [] for blank queries', () => {
    expect(searchProducts(list, '')).toEqual([]);
    expect(searchProducts(list, '   ')).toEqual([]);
  });
  it('matches Arabic ya/kaf and ZWNJ variants', () => {
    expect(searchProducts(list, 'گوشي').map((p) => p.id)).toEqual(['a', 'c']);
    expect(searchProducts(list, 'لپ‌تاپ').map((p) => p.id)).toEqual(['b']);
  });
  it('requires all tokens', () => {
    expect(searchProducts(list, 'گوشی A56').map((p) => p.id)).toEqual(['a']);
    expect(searchProducts(list, 'گوشی ایسوس')).toEqual([]);
  });
  it('ranks prefix matches first', () => {
    expect(searchProducts(list, 'سامسونگ').map((p) => p.id)).toEqual(['a', 'c']);
    expect(searchProducts(list, 'گوشی')[0].id).toBe('a');
  });
  it('lists available products before sold-out ones with the same relevance', () => {
    const out = { ...mk('z', 'گوشی سامسونگ مدل Z'), stock: 0 };
    const ids = searchProducts([out, mk('y', 'گوشی سامسونگ مدل Y')], 'سامسونگ').map((p) => p.id);
    expect(ids).toEqual(['y', 'z']);
  });
  it('searches the marketing group and respects limit', () => {
    expect(searchProducts(list, 'تکنو تایم').map((p) => p.id)).toEqual(['d']);
    expect(searchProducts(list, 'گوشی', 1)).toHaveLength(1);
  });
});
