import { describe, expect, it } from 'vitest';
import { addedMessage } from '@/utils/announce';

describe('addedMessage', () => {
  it('differs between consecutive additions of the same product so screen readers re-announce', () => {
    expect(addedMessage('گوشی', 1)).toBe('«گوشی» به سبد خرید اضافه شد؛ تعداد: ۱');
    expect(addedMessage('گوشی', 1) === addedMessage('گوشی', 2)).toBe(false);
  });
});
