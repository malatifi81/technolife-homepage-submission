import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import styles from './Header.module.css';
import Drawer from './Drawer';
import SmartLink from './SmartLink';
import { categories, maxQtyFor, productsByIds, products, promoBar, quickLinks } from '@/data';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useNow } from '@/contexts/ClockContext';
import { formatNumber, formatPrice } from '@/utils/format';
import { addedMessage } from '@/utils/announce';
import { effectivePrice } from '@/utils/promo';
import { searchProducts } from '@/utils/search';

function Search() {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrap = useRef<HTMLDivElement>(null);
  const { add } = useCart();
  const now = useNow();
  const results = useMemo(() => searchProducts(products, q), [q]);
  const visible = open && q.trim() !== '';

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const choose = (id: string) => {
    add(id);
    setOpen(false);
    setActive(-1);
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setOpen(false);
      setActive(-1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(-1, a - 1));
    } else if (e.key === 'Enter' && active >= 0 && results[active]) {
      e.preventDefault();
      if (maxQtyFor(results[active].id) > 0) choose(results[active].id);
    }
  };

  return (
    <div className={styles.search} ref={wrap} role="search">
      <label htmlFor="site-search" className="srOnly">
        جستجو در محصولات
      </label>
      <svg
        className={styles.searchIcon}
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        id="site-search"
        type="search"
        autoComplete="off"
        value={q}
        placeholder="محصول، برند یا دسته مورد نظرتان را جستجو کنید"
        role="combobox"
        aria-expanded={visible}
        aria-controls="search-listbox"
        aria-autocomplete="list"
        aria-activedescendant={visible && active >= 0 ? `sr-${active}` : undefined}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKey}
      />
      {q && (
        <button
          type="button"
          className={styles.clear}
          aria-label="پاک‌کردن جستجو"
          onClick={() => {
            setQ('');
            setActive(-1);
          }}
        >
          ×
        </button>
      )}
      {visible && (
        <div className={styles.panel}>
          <p className="srOnly" role="status">
            {results.length === 0 ? 'نتیجه‌ای یافت نشد' : `${formatNumber(results.length)} نتیجه یافت شد`}
          </p>
          {results.length === 0 ? (
            <p className={styles.empty}>نتیجه‌ای برای «{q}» پیدا نشد.</p>
          ) : (
            <>
              <ul id="search-listbox" role="listbox" aria-label="نتایج جستجو">
                {results.map((p, i) => (
                  <li
                    key={p.id}
                    id={`sr-${i}`}
                    role="option"
                    aria-selected={i === active}
                    aria-disabled={maxQtyFor(p.id) < 1}
                    className={i === active ? styles.activeRow : styles.row}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => maxQtyFor(p.id) > 0 && choose(p.id)}
                  >
                    <span className={styles.rowName}>{p.name}</span>
                    <span className={styles.rowEnd}>
                      {maxQtyFor(p.id) > 0 ? `${formatPrice(effectivePrice(p, now))} تومان` : 'ناموجود'}
                    </span>
                  </li>
                ))}
              </ul>
              <p className={styles.hint}>با کلید Enter یا کلیک، کالا به سبد خرید اضافه می‌شود.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function CartDrawer({ onClose }: { onClose: () => void }) {
  const { entries, subtotal, inc, dec, remove, clear } = useCart();
  const now = useNow();
  return (
    <Drawer
      title="سبد خرید"
      onClose={onClose}
      footer={
        <>
          <div className={styles.sum}>
            <span>جمع کل</span>
            <b>{formatPrice(subtotal)} تومان</b>
          </div>
          <button type="button" className={styles.primaryBtn} disabled={entries.length === 0}>
            ادامه خرید (نمونه آموزشی)
          </button>
          {entries.length > 0 && (
            <button type="button" className={styles.linkBtn} onClick={clear}>
              خالی‌کردن سبد
            </button>
          )}
        </>
      }
    >
      {entries.length === 0 ? (
        <p className={styles.empty}>سبد خرید شما خالی است.</p>
      ) : (
        <ul className={styles.cartList}>
          {entries.map(({ product: p, qty }) => (
            <li key={p.id}>
              <div>
                <b>{p.name}</b>
                <small>{formatPrice(effectivePrice(p, now))} تومان</small>
              </div>
              <div className={styles.qty}>
                <button
                  type="button"
                  aria-label={`افزایش ${p.name}`}
                  onClick={() => inc(p.id)}
                  disabled={qty >= maxQtyFor(p.id)}
                >
                  +
                </button>
                <span aria-live="polite" data-testid="qty">
                  {formatNumber(qty)}
                </span>
                <button type="button" aria-label={`کاهش ${p.name}`} onClick={() => dec(p.id)}>
                  −
                </button>
                <button type="button" className={styles.rm} aria-label={`حذف ${p.name}`} onClick={() => remove(p.id)}>
                  حذف
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}

function WishlistDrawer({ onClose }: { onClose: () => void }) {
  const wish = useWishlist();
  const { add } = useCart();
  const now = useNow();
  const ids = products.filter((p) => wish.has(p.id)).map((p) => p.id);
  const items = productsByIds(ids);
  return (
    <Drawer title="علاقه‌مندی‌ها" onClose={onClose}>
      {items.length === 0 ? (
        <p className={styles.empty}>فهرست علاقه‌مندی‌های شما خالی است.</p>
      ) : (
        <ul className={styles.cartList}>
          {items.map((p) => (
            <li key={p.id}>
              <div>
                <b>{p.name}</b>
                <small>{formatPrice(effectivePrice(p, now))} تومان</small>
              </div>
              <div className={styles.qty}>
                <button
                  type="button"
                  className={styles.wide}
                  disabled={maxQtyFor(p.id) < 1}
                  onClick={() => add(p.id)}
                  aria-label={`افزودن ${p.name} به سبد`}
                >
                  افزودن به سبد
                </button>
                <button
                  type="button"
                  className={styles.rm}
                  aria-label={`حذف ${p.name} از علاقه‌مندی‌ها`}
                  onClick={() => wish.toggle(p.id)}
                >
                  حذف
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}

export default function Header() {
  const { count, lastAdded } = useCart();
  const wish = useWishlist();
  const [drawer, setDrawer] = useState<'cart' | 'wish' | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaBtn = useRef<HTMLButtonElement>(null);
  const hoverOpened = useRef(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.promo}>
          <span>{promoBar}</span>
        </div>
        <div className={`container ${styles.top}`}>
          <button
            type="button"
            className={styles.burger}
            aria-label="منوی دسته‌بندی"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            ☰
          </button>
          <a href="./" className={styles.logo} aria-label="تکنولایف، صفحه اصلی">
            <span className={styles.mark} aria-hidden="true" />
            تکنولایف
            <small>نسخه آموزشی</small>
          </a>
          <Search />
          <div className={styles.actions}>
            <button type="button" className={styles.login}>
              ورود | ثبت نام
            </button>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label={`علاقه‌مندی‌ها، ${formatNumber(wish.count)} کالا`}
              onClick={() => setDrawer('wish')}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
              {wish.count > 0 && <span className={styles.badge}>{formatNumber(wish.count)}</span>}
            </button>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label={`سبد خرید، ${formatNumber(count)} کالا`}
              onClick={() => setDrawer('cart')}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M3 4h2l2.4 10.5a1 1 0 0 0 1 .8h8.2a1 1 0 0 0 1-.8L19 8H6" />
                <circle cx="9" cy="19" r="1.3" />
                <circle cx="17" cy="19" r="1.3" />
              </svg>
              {count > 0 && <span className={styles.badge}>{formatNumber(count)}</span>}
            </button>
          </div>
        </div>
        <p className="srOnly" role="status">
          {lastAdded ? addedMessage(lastAdded.name, lastAdded.qty) : ''}
        </p>
      </header>
      <nav id="main-nav" className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="ناوبری اصلی">
        <div className={`container ${styles.navInner}`}>
          <div
            className={styles.mega}
            onMouseEnter={() => {
              hoverOpened.current = true;
              setMegaOpen(true);
            }}
            onMouseLeave={() => {
              hoverOpened.current = false;
              setMegaOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && megaOpen) {
                hoverOpened.current = false;
                setMegaOpen(false);
                megaBtn.current?.focus();
              }
            }}
          >
            <button
              ref={megaBtn}
              type="button"
              className={styles.megaBtn}
              aria-expanded={megaOpen}
              aria-controls="mega-list"
              onClick={() => {
                // کلیک پس از باز شدن با hover، منو را نمی‌بندد؛ در لمسی/کیبورد جابه‌جا می‌کند
                if (hoverOpened.current) hoverOpened.current = false;
                else setMegaOpen((v) => !v);
              }}
            >
              ☰ دسته‌بندی محصولات
            </button>
            <ul id="mega-list" className={styles.megaList} hidden={!megaOpen}>
              {categories.map((c) => (
                <li key={c.title}>
                  <SmartLink href={c.href}>{c.title}</SmartLink>
                </li>
              ))}
            </ul>
          </div>
          <ul className={styles.links}>
            {quickLinks.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href}>
                  {l.label}
                  {l.badge && <span className={styles.new}>{l.badge}</span>}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {drawer === 'cart' && <CartDrawer onClose={() => setDrawer(null)} />}
      {drawer === 'wish' && <WishlistDrawer onClose={() => setDrawer(null)} />}
    </>
  );
}
