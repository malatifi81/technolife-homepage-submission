import { describe, expect, it } from 'vitest';
import { glyphFor } from '@/utils/glyph';

describe('glyphFor', () => {
  it('maps product and banner names to a meaningful icon', () => {
    expect(glyphFor('گوشی موبایل اپل مدل iPhone 17 Pro')).toBe('phone');
    expect(glyphFor('لپ تاپ ایسوس مدل Vivobook')).toBe('laptop');
    expect(glyphFor('هندزفری بلوتوثی شیائومی')).toBe('headphones');
    expect(glyphFor('ساعت هوشمند اپل واچ')).toBe('watch');
    expect(glyphFor('شارژر دیواری 25 وات')).toBe('charger');
    expect(glyphFor('تلویزیون ال ای دی 43 اینچ')).toBe('tv');
    expect(glyphFor('اپیلاتور جی دبلیو مدل GW-204')).toBe('home');
  });
  it('is robust to Arabic ya/kaf and falls back to a generic tag', () => {
    expect(glyphFor('گوشي سامسونگ')).toBe('phone');
    expect(glyphFor('شعبه دیجیتال بانک ملت')).toBe('tag');
    expect(glyphFor('')).toBe('tag');
  });
  it('prefers headphones over phone for "هندزفری گوشی"', () => {
    expect(glyphFor('هندزفری مخصوص گوشی')).toBe('headphones');
  });
});
