import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import styles from './Home.module.css';
import SmartLink from './SmartLink';
import type { LandingModule, Product } from '@/types';
import { maxQtyFor, productsByIds } from '@/data';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useNow, useTicker } from '@/contexts/ClockContext';
import { countdown, formatNumber, formatPrice, percentOff } from '@/utils/format';
import { earliestDeadline, isPromoActive } from '@/utils/promo';
import { bannerBackground, softBackground } from '@/utils/visual';
import { glyphFor } from '@/utils/glyph';
import { rovingTarget } from '@/utils/roving';
import Glyph from './Glyph';

/** `max` فقط برای تست/نمونه است؛ پیش‌فرض همان قانون مرکزی `maxQtyFor` */
function ProductCardBase({ product: p, max }: { product: Product; max?: number }) {
  const now = useNow();
  const { add, qtyOf } = useCart();
  const wish = useWishlist();
  const limit = max ?? maxQtyFor(p.id);
  const out = limit < 1;
  const active = isPromoActive(p, now);
  const price = active ? p.salePrice : p.price;
  const off = active ? percentOff(p.price, p.salePrice) : 0;
  const inCart = qtyOf(p.id);
  const atLimit = inCart >= limit;
  const liked = wish.has(p.id);

  return (
    <article data-rail-item="" className={`${styles.card} ${out ? styles.cardOut : ''}`}>
      <div className={styles.thumb} style={{ background: softBackground(p.hue) }} aria-hidden="true">
        <Glyph kind={glyphFor(`${p.name} ${p.group}`)} size={64} />
        {p.color && <i className={styles.swatch} style={{ background: p.color }} />}
      </div>
      <button
        type="button"
        className={styles.heart}
        aria-pressed={liked}
        aria-label={liked ? `حذف ${p.name} از علاقه‌مندی‌ها` : `افزودن ${p.name} به علاقه‌مندی‌ها`}
        onClick={() => wish.toggle(p.id)}
      >
        {liked ? '♥' : '♡'}
      </button>
      <h3 className={styles.cardTitle}>{p.name}</h3>
      {out ? (
        <p className={styles.soldOut}>ناموجود</p>
      ) : (
        <div className={styles.priceRow}>
          {off > 0 ? <span className={styles.off}>{formatNumber(off)}٪</span> : <span />}
          <div className={styles.prices}>
            <b>
              {formatPrice(price)} <small>تومان</small>
            </b>
            {off > 0 && <s>{formatPrice(p.price)}</s>}
          </div>
        </div>
      )}
      {!out && p.stock <= 3 && <p className={styles.low}>تنها {formatNumber(p.stock)} عدد در انبار</p>}
      <button
        type="button"
        className={styles.addBtn}
        disabled={out || atLimit}
        onClick={() => add(p.id)}
        aria-label={out ? `${p.name} ناموجود` : `افزودن ${p.name} به سبد`}
      >
        {out ? 'ناموجود' : inCart > 0 ? `در سبد (${formatNumber(inCart)})` : 'افزودن به سبد'}
      </button>
    </article>
  );
}
export const ProductCard = memo(ProductCardBase);

export function Rail({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLSpanElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const off = Math.abs(el.scrollLeft);
    setEdge({ start: off < 2, end: off + el.clientWidth >= el.scrollWidth - 2 });
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  /** dir=1 → بعدی (در RTL به سمت چپ) */
  const by = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: -dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  // roving tabindex: فقط عضو فعالِ ریل با Tab قابل‌دسترسی است؛ بقیه با فلش‌ها
  const [active, setActive] = useState(0);
  const focusablesOf = (item: HTMLElement): HTMLElement[] =>
    item.matches('a[href],button')
      ? [item]
      : Array.from(item.querySelectorAll<HTMLElement>('a[href],button:not([disabled])'));
  const itemsOf = (): HTMLElement[] =>
    Array.from(ref.current?.querySelectorAll<HTMLElement>('[data-rail-item]') ?? []).filter(
      (it) => focusablesOf(it).length > 0,
    );
  const applyTabindex = (idx: number) => {
    itemsOf().forEach((it, i) => focusablesOf(it).forEach((f) => f.setAttribute('tabindex', i === idx ? '0' : '-1')));
  };
  useEffect(() => {
    applyTabindex(active);
  });

  const onKey = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const list = itemsOf();
    const idx = list.findIndex((it) => it.contains(e.target as Node));
    if (idx >= 0) {
      const to = rovingTarget(e.key, idx, list.length);
      if (to === null) return;
      e.preventDefault();
      setActive(to);
      applyTabindex(to);
      focusablesOf(list[to])[0]?.focus();
      list[to].scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
      return;
    }
    if (e.key === 'ArrowLeft') by(1);
    else if (e.key === 'ArrowRight') by(-1);
  };
  const onFocus = (e: FocusEvent) => {
    const idx = itemsOf().findIndex((it) => it.contains(e.target as Node));
    if (idx >= 0 && idx !== active) {
      setActive(idx);
      applyTabindex(idx);
    }
  };

  return (
    <div className={styles.rail}>
      <button type="button" className="skipRail" onClick={() => endRef.current?.focus()}>
        رد شدن از «{label}»
      </button>
      <button
        type="button"
        className={`${styles.railBtn} ${styles.railR}`}
        aria-label={`${label}: قبلی`}
        disabled={edge.start}
        onClick={() => by(-1)}
      >
        ›
      </button>
      <div
        ref={ref}
        className={styles.railScroll}
        tabIndex={0}
        role="group"
        aria-label={label}
        onScroll={measure}
        onKeyDown={onKey}
        onFocus={onFocus}
      >
        {children}
      </div>
      <button
        type="button"
        className={`${styles.railBtn} ${styles.railL}`}
        aria-label={`${label}: بعدی`}
        disabled={edge.end}
        onClick={() => by(1)}
      >
        ‹
      </button>
      <span ref={endRef} tabIndex={-1} className="srOnly">
        پایان «{label}»
      </span>
    </div>
  );
}

function Timer({ products }: { products: Product[] }) {
  const now = useTicker(1000);
  if (now === null) return <span className={styles.timer}>--:--:--</span>;
  const target = earliestDeadline(products, now);
  if (target === null)
    return (
      <span className={styles.timer} role="timer">
        پایان یافت
      </span>
    );
  const c = countdown(target - now);
  return (
    <span className={styles.timer} role="timer" aria-label="زمان باقی‌مانده تا پایان پیشنهاد">
      {`${c.h}:${c.m}:${c.s}`}
    </span>
  );
}

export function ProductCarousel({ module: m }: { module: LandingModule }) {
  const list = productsByIds(m.productIds ?? []);
  const now = useNow();
  const title = m.title ?? 'پیشنهادهای ویژه';
  const headId = `mod-${m.id}`;
  const variant = m.variant ?? 'default';
  const expiredAll = variant === 'technoTime' && earliestDeadline(list, now) === null;
  const banner = m.banners?.[0];

  return (
    <section className={`container ${styles.block}`} aria-labelledby={headId}>
      <div className={variant === 'technoTime' ? styles.tt : variant === 'technoOff' ? styles.off2 : styles.whiteBox}>
        <div className={styles.blockHead}>
          <h2 id={headId}>{title}</h2>
          {variant === 'technoTime' && <Timer products={list} />}
          {m.href && (
            <SmartLink href={m.href} className={styles.more}>
              نمایش همه ‹
            </SmartLink>
          )}
        </div>
        {expiredAll && (
          <p className={styles.ttEnd}>مهلت این پیشنهاد به پایان رسیده و قیمت‌ها به حالت عادی بازگشته‌اند.</p>
        )}
        <div className={variant === 'technoOff' ? styles.offGrid : undefined}>
          {variant === 'technoOff' && banner && (
            <SmartLink href={banner.href} className={styles.offBanner}>
              <span style={{ background: bannerBackground(banner.hue) }} aria-hidden="true">
                تکنوآف
              </span>
            </SmartLink>
          )}
          <Rail label={title}>
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Rail>
        </div>
      </div>
    </section>
  );
}
