import { describe, expect, it } from 'vitest';
import { rovingTarget } from '@/utils/roving';

describe('rovingTarget (RTL)', () => {
  it('ArrowLeft moves to the next item and ArrowRight to the previous one', () => {
    expect(rovingTarget('ArrowLeft', 0, 5)).toBe(1);
    expect(rovingTarget('ArrowRight', 3, 5)).toBe(2);
  });
  it('clamps at both ends', () => {
    expect(rovingTarget('ArrowLeft', 4, 5)).toBe(4);
    expect(rovingTarget('ArrowRight', 0, 5)).toBe(0);
  });
  it('Home/End jump to the ends; other keys and empty rails are ignored', () => {
    expect(rovingTarget('Home', 3, 5)).toBe(0);
    expect(rovingTarget('End', 1, 5)).toBe(4);
    expect(rovingTarget('Enter', 1, 5)).toBeNull();
    expect(rovingTarget('ArrowLeft', 0, 0)).toBeNull();
  });
});
