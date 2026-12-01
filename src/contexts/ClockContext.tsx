import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { makeClock } from '@/utils/clock';

const clock = makeClock(process.env.NEXT_PUBLIC_CLOCK_START);

const NowCtx = createContext<number>(0);

/**
 * زمان برنامه با دقت ۳۰ ثانیه.
 * مقدار اولیه همان `serverNow` سرور است؛ بنابراین HTML سرور و رندر اول کلاینت یکسان‌اند
 * (بدون hydration mismatch و بدون قیمت کهنه). پس از mount ساعت واقعی کلاینت جایگزین می‌شود.
 */
export function ClockProvider({ serverNow, children }: { serverNow?: number; children: ReactNode }) {
  const [now, setNow] = useState<number>(serverNow ?? clock());
  useEffect(() => {
    const tick = () => setNow(clock());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <NowCtx.Provider value={now}>{children}</NowCtx.Provider>;
}
export const useNow = (): number => useContext(NowCtx);

/** زمان فعلی با فاصله‌ی دلخواه (مثلاً هر ثانیه برای تایمر)؛ null تا قبل از mount */
export function useTicker(ms = 1000): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(clock());
    tick();
    const id = window.setInterval(tick, ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return now;
}
