import { describe, expect, it } from 'vitest';
import { deadlineOf, earliestDeadline, effectivePrice, isPromoActive, startOfUtcDay } from '@/utils/promo';
import { currentTime, makeClock } from '@/utils/clock';
import type { Product } from '@/types';

const p = (over: Partial<Product>): Product => ({
  id: 'x',
  code: 'x',
  name: 'x',
  price: 1000,
  salePrice: 800,
  stock: 1,
  group: '',
  deadline: 5000,
  permanent: false,
  color: null,
  hue: 0,
  ...over,
});

describe('promotions', () => {
  it('is active before the deadline and expired after', () => {
    expect(isPromoActive(p({}), 4999)).toBe(true);
    expect(isPromoActive(p({}), 5000)).toBe(false);
    expect(effectivePrice(p({}), 6000)).toBe(1000);
    expect(effectivePrice(p({}), 1000)).toBe(800);
  });
  it('permanent and deadline-less promotions never expire', () => {
    expect(isPromoActive(p({ permanent: true }), 99999)).toBe(true);
    expect(isPromoActive(p({ deadline: null }), 99999)).toBe(true);
  });
  it('no promotion when sale price is not lower', () => {
    expect(isPromoActive(p({ salePrice: 1000 }), 1)).toBe(false);
  });
  it('finds the earliest future deadline', () => {
    const list = [
      p({ deadline: 9000 }),
      p({ deadline: 3000 }),
      p({ deadline: 100 }),
      p({ permanent: true, deadline: 50 }),
    ];
    expect(earliestDeadline(list, 200)).toBe(3000);
    expect(earliestDeadline(list, 99999)).toBeNull();
  });
});

describe('rolling promotions (demo data)', () => {
  const rolling = p({ rollingHours: 24, deadline: null });
  it('is anchored to the UTC day and never expires within a day', () => {
    const day = Date.parse('2026-11-22T00:00:00Z');
    for (const h of [0, 1, 6, 12, 18, 23.99]) expect(isPromoActive(rolling, day + h * 3_600_000)).toBe(true);
    expect(deadlineOf(rolling, day + 5 * 3_600_000)).toBe(day + 24 * 3_600_000);
  });
  it('resets at the next UTC day', () => {
    const next = Date.parse('2026-11-23T00:00:00Z');
    expect(deadlineOf(rolling, next + 1000)).toBe(next + 24 * 3_600_000);
    expect(startOfUtcDay(next + 1000)).toBe(next);
  });
  it('the earliest deadline accounts for rolling and absolute promotions', () => {
    const now = Date.parse('2026-11-22T10:00:00Z');
    const abs = p({ deadline: now + 1000 });
    expect(earliestDeadline([rolling, abs], now)).toBe(now + 1000);
    expect(earliestDeadline([rolling], now)).toBe(startOfUtcDay(now) + 24 * 3_600_000);
  });
});

describe('clock', () => {
  it('defaults to the real clock', () => {
    expect(Math.abs(makeClock(undefined)() - Date.now())).toBeLessThan(2000);
  });
  it('a start instant (demo/test only) begins there and keeps advancing', () => {
    const start = Date.parse('2026-11-18T00:00:00.000Z');
    const c = makeClock('2026-11-18T00:00:00.000Z', Date.now());
    expect(Math.abs(c() - start)).toBeLessThan(2000);
  });
  it('ignores an invalid start instant', () => {
    expect(Math.abs(makeClock('not-a-date')() - Date.now())).toBeLessThan(2000);
    expect(Math.abs(makeClock('')() - Date.now())).toBeLessThan(2000);
  });
  it('currentTime returns a number near the clock', () => {
    expect(Math.abs(currentTime() - Date.now())).toBeLessThan(2000);
  });
});
