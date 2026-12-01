/**
 * مقصد بعدی در یک ریل با roving tabindex (RTL: ← = بعدی، → = قبلی).
 * null یعنی کلید مربوط به پیمایش ریل نیست.
 */
export function rovingTarget(key: string, current: number, length: number): number | null {
  if (length < 1) return null;
  switch (key) {
    case 'ArrowLeft':
      return Math.min(length - 1, current + 1);
    case 'ArrowRight':
      return Math.max(0, current - 1);
    case 'Home':
      return 0;
    case 'End':
      return length - 1;
    default:
      return null;
  }
}
