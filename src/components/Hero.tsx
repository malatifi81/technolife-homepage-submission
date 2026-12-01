import { useEffect, useRef, useState, type PointerEvent } from 'react';
import styles from './Home.module.css';
import SmartLink from './SmartLink';
import type { Banner } from '@/types';
import { bannerBackground } from '@/utils/visual';
import { formatNumber } from '@/utils/format';

const FALLBACK = 'پیشنهاد ویژه';

export default function Hero({ banners }: { banners: Banner[] }) {
  const n = banners.length;
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const playing = !userPaused && !hover && !reduced;
  useEffect(() => {
    if (!playing || n < 2) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => window.clearInterval(t);
  }, [playing, n]);

  if (n === 0) return null;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const b = banners[i];
  const onUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); // RTL: کشیدن به چپ = بعدی
  };

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="بنرهای اصلی"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div
        className={styles.slide}
        style={{ background: bannerBackground(b.hue) }}
        role="group"
        aria-roledescription="اسلاید"
        aria-label={`${formatNumber(i + 1)} از ${formatNumber(n)}`}
        aria-live={playing ? 'off' : 'polite'}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={onUp}
        onPointerCancel={() => (startX.current = null)}
      >
        <div className={styles.slideText}>
          <h2>{b.title || FALLBACK}</h2>
          <SmartLink href={b.href} className={styles.cta}>
            مشاهده
          </SmartLink>
        </div>
        <div className={styles.slideArt} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
      <button type="button" className={`${styles.nav} ${styles.navR}`} aria-label="اسلاید قبلی" onClick={() => go(-1)}>
        ›
      </button>
      <button type="button" className={`${styles.nav} ${styles.navL}`} aria-label="اسلاید بعدی" onClick={() => go(1)}>
        ‹
      </button>
      <div className={styles.dots}>
        <button
          type="button"
          className={styles.pause}
          aria-label={userPaused ? 'پخش خودکار' : 'توقف پخش خودکار'}
          aria-pressed={userPaused}
          onClick={() => setUserPaused((v) => !v)}
        >
          {userPaused ? '▶' : '❚❚'}
        </button>
        {banners.map((x, k) => (
          <button
            key={x.id}
            type="button"
            className={styles.dotHit}
            aria-label={`اسلاید ${formatNumber(k + 1)}`}
            aria-current={k === i}
            onClick={() => setI(k)}
          >
            <span className={k === i ? styles.dotOn : styles.dot} />
          </button>
        ))}
      </div>
    </section>
  );
}
