import { describe, expect, it } from 'vitest';
import { createCartReducer, initialCart, sanitizeLines, type CartState } from '@/contexts/cartReducer';

const stock: Record<string, number> = { a: 3, b: 50, z: 0 };
const limit = (id: string) => Math.min(10, stock[id] ?? 0);
const reduce = createCartReducer(limit);
const run = (s: CartState, ...acts: Parameters<typeof reduce>[1][]) => acts.reduce(reduce, s);

describe('cart reducer', () => {
  it('adds and increments up to the stock limit', () => {
    const incs = Array.from({ length: 6 }, () => ({ type: 'INC', id: 'a' }) as const);
    const s = run(initialCart, { type: 'ADD', id: 'a' }, ...incs);
    expect(s.lines).toEqual([{ id: 'a', qty: 3 }]);
  });
  it('caps quantity at 10 even with large stock', () => {
    const adds = Array.from({ length: 20 }, () => ({ type: 'ADD', id: 'b' }) as const);
    const s = run(initialCart, { type: 'ADD', id: 'b' }, ...adds);
    expect(s.lines[0].qty).toBe(10);
  });
  it('ignores unknown and out-of-stock products', () => {
    expect(run(initialCart, { type: 'ADD', id: 'z' }).lines).toEqual([]);
    expect(run(initialCart, { type: 'ADD', id: 'nope' }).lines).toEqual([]);
  });
  it('decrement removes the line at zero', () => {
    const s = run(initialCart, { type: 'ADD', id: 'a' }, { type: 'INC', id: 'a' }, { type: 'DEC', id: 'a' });
    expect(s.lines[0].qty).toBe(1);
    expect(run(s, { type: 'DEC', id: 'a' }).lines).toEqual([]);
  });
  it('removes and clears', () => {
    const s = run(initialCart, { type: 'ADD', id: 'a' }, { type: 'ADD', id: 'b' });
    expect(run(s, { type: 'REMOVE', id: 'a' }).lines.map((l) => l.id)).toEqual(['b']);
    expect(run(s, { type: 'CLEAR' }).lines).toEqual([]);
  });
});

describe('hydration and sanitizing', () => {
  it('marks state as hydrated and keeps valid lines', () => {
    const s = reduce(initialCart, { type: 'HYDRATE', raw: [{ id: 'a', qty: 2 }] });
    expect(s).toEqual({ lines: [{ id: 'a', qty: 2 }], hydrated: true });
  });
  it('hydrating undefined still marks hydrated (empty storage)', () => {
    expect(reduce(initialCart, { type: 'HYDRATE', raw: undefined })).toEqual({ lines: [], hydrated: true });
  });
  it('drops tampered or corrupt entries', () => {
    const raw = [
      { id: 'a', qty: 99 },
      { id: 'a', qty: 1 },
      { id: 'ghost', qty: 1 },
      { id: 'z', qty: 1 },
      { id: 'b', qty: -2 },
      { id: 'b', qty: 1.5 },
      { id: 'b', qty: NaN },
      { id: 5, qty: 1 },
      null,
      'x',
      { product: { price: 1 }, quantity: 3 },
    ];
    expect(sanitizeLines(raw, limit)).toEqual([{ id: 'a', qty: 3 }]);
  });
  it('rejects non-array input', () => {
    expect(sanitizeLines({ id: 'a', qty: 1 }, limit)).toEqual([]);
    expect(sanitizeLines('[]', limit)).toEqual([]);
  });
});
