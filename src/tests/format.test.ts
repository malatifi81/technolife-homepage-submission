import { describe, expect, it } from 'vitest';
import { countdown, formatNumber, formatPrice, normalizeFa, percentOff, toInt } from '@/utils/format';

describe('formatPrice', () => {
  it('formats with Persian digits and separators', () => {
    expect(formatPrice(1250000)).toBe(new Intl.NumberFormat('fa-IR').format(1250000));
    expect(formatPrice(0)).toBe('۰');
  });
  it('is safe for NaN, Infinity and negatives', () => {
    expect(formatPrice(NaN)).toBe('۰');
    expect(formatPrice(Infinity)).toBe('۰');
    expect(formatPrice(-5)).toBe('۰');
  });
});

describe('percentOff', () => {
  it('computes rounded percentage', () => {
    expect(percentOff(3200000, 2990000)).toBe(7);
    expect(percentOff(1000, 900)).toBe(10);
  });
  it('returns 0 for invalid or non-discounted input', () => {
    expect(percentOff(1000, 1000)).toBe(0);
    expect(percentOff(1000, 1200)).toBe(0);
    expect(percentOff(0, 0)).toBe(0);
    expect(percentOff(NaN, 5)).toBe(0);
    expect(percentOff(1000, -1)).toBe(0);
  });
  it('never exceeds 100', () => {
    expect(percentOff(1000, 0)).toBe(100);
  });
});

describe('formatNumber', () => {
  it('formats integers with Persian digits (negatives allowed) and tolerates invalid input', () => {
    expect(formatNumber(12)).toBe('۱۲');
    expect(formatNumber(NaN)).toBe('۰');
  });
});

describe('toInt', () => {
  it('truncates finite numbers and falls back otherwise', () => {
    expect(toInt(4.9)).toBe(4);
    expect(toInt('x', 7)).toBe(7);
    expect(toInt(NaN)).toBe(0);
  });
});

describe('normalizeFa', () => {
  it('unifies Arabic ya/kaf, ZWNJ and digits', () => {
    expect(normalizeFa('گوشي')).toBe('گوشی');
    expect(normalizeFa('كيبورد')).toBe('کیبورد');
    expect(normalizeFa('لپ‌تاپ')).toBe('لپ تاپ');
    expect(normalizeFa('مدل ۱۲٣')).toBe('مدل 123');
  });
  it('collapses whitespace and lowercases', () => {
    expect(normalizeFa('  GALAXY   S25 ')).toBe('galaxy s25');
  });
});

describe('countdown', () => {
  it('splits into h/m/s with padding', () => {
    const c = countdown((3600 * 2 + 60 * 5 + 9) * 1000);
    expect(c).toEqual({ h: '۰۲', m: '۰۵', s: '۰۹', expired: false });
  });
  it('is expired for zero, negative or invalid input', () => {
    expect(countdown(0).expired).toBe(true);
    expect(countdown(-1000).expired).toBe(true);
    expect(countdown(NaN).expired).toBe(true);
  });
});
