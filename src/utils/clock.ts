/**
 * ساعت برنامه. پیش‌فرض ساعت واقعی است.
 * `startIso` فقط برای دمو و تست قطعی است: ساعت از همان لحظه شروع می‌شود و به‌صورت زنده جلو می‌رود.
 * مقدار نامعتبر نادیده گرفته می‌شود.
 */
export function makeClock(startIso: string | undefined, realNow: number = Date.now()): () => number {
  const start = startIso ? Date.parse(startIso) : NaN;
  const offset = Number.isFinite(start) ? start - realNow : 0;
  return () => Date.now() + offset;
}

/** زمان فعلی یک‌باره؛ برای getServerSideProps */
export const currentTime = (startIso?: string): number => makeClock(startIso)();
