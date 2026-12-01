import styles from './Home.module.css';
import SmartLink from './SmartLink';
import { Rail, ProductCarousel } from './Product';
import Hero from './Hero';
import type { Banner, LandingModule } from '@/types';
import { bannerBackground, softBackground } from '@/utils/visual';
import { glyphFor } from '@/utils/glyph';
import Glyph from './Glyph';

const FALLBACK = 'پیشنهاد ویژه';
const LABELS: Record<string, string> = {
  CircleCategories: 'دسته‌بندی‌های پرطرفدار',
  CircleCenterBanners: 'انتخاب موبایل بر اساس ویژگی',
  CircleDownBanners: 'انتخاب گوشی بر اساس قیمت',
};

function Circles({ m }: { m: LandingModule }) {
  const label = m.title ?? LABELS[m.source] ?? 'دسته‌بندی‌ها';
  return (
    <section className={`container ${styles.block}`} aria-label={label}>
      <Rail label={label}>
        {(m.banners ?? []).map((b) => (
          <SmartLink key={b.id} href={b.href} className={styles.circle} railItem>
            <span style={{ background: softBackground(b.hue) }} aria-hidden="true">
              <Glyph kind={glyphFor(b.title)} size={56} />
            </span>
            {b.title || FALLBACK}
          </SmartLink>
        ))}
      </Rail>
    </section>
  );
}

function BannerTile({ b, tall }: { b: Banner; tall?: boolean }) {
  return (
    <SmartLink href={b.href} className={`${styles.banner} ${tall ? styles.bannerWide : ''}`}>
      <span className={styles.bannerBg} style={{ background: bannerBackground(b.hue) }} aria-hidden="true" />
      <h3>{b.title || FALLBACK}</h3>
    </SmartLink>
  );
}

function BannerRow({ m }: { m: LandingModule }) {
  const items = m.banners ?? [];
  return (
    <div className={`container ${styles.block}`}>
      <div className={styles.bannerRow} style={{ gridTemplateColumns: `repeat(${Math.min(3, items.length)}, 1fr)` }}>
        {items.map((b) => (
          <BannerTile key={b.id} b={b} tall={m.kind === 'fullBanner'} />
        ))}
      </div>
    </div>
  );
}

function Brands({ m }: { m: LandingModule }) {
  const id = `mod-${m.id}`;
  return (
    <section className={`container ${styles.block}`} aria-labelledby={id}>
      <h2 id={id} className={styles.center}>
        {m.title}
      </h2>
      <ul className={styles.brandGrid}>
        {(m.banners ?? []).map((b) => (
          <li key={b.id}>
            <SmartLink href={b.href} className={styles.brandCell}>
              <span style={{ background: softBackground(b.hue) }}>{b.title}</span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Articles({ m }: { m: LandingModule }) {
  const id = `mod-${m.id}`;
  return (
    <section className={`container ${styles.block}`} aria-labelledby={id}>
      <div className={styles.blockHead}>
        <h2 id={id}>{m.title}</h2>
      </div>
      <Rail label={m.title ?? 'مقالات'}>
        {(m.banners ?? []).map((a) => (
          <article key={a.id} data-rail-item="" className={styles.article}>
            <div style={{ background: bannerBackground(a.hue) }} aria-hidden="true" />
            <h3>
              <SmartLink href={a.href}>{a.title || 'مقاله نمونه'}</SmartLink>
            </h3>
          </article>
        ))}
      </Rail>
    </section>
  );
}

export function ModuleRenderer({ module: m }: { module: LandingModule }) {
  switch (m.kind) {
    case 'hero':
      return <Hero banners={m.banners ?? []} />;
    case 'circles':
      return <Circles m={m} />;
    case 'carousel':
      return <ProductCarousel module={m} />;
    case 'bannerRow':
    case 'fullBanner':
      return <BannerRow m={m} />;
    case 'brands':
      return <Brands m={m} />;
    case 'articles':
      return <Articles m={m} />;
    default:
      return null;
  }
}

export function Seo() {
  return (
    <section className={`container ${styles.block}`} aria-labelledby="mod-seo">
      <div className={styles.seo}>
        <h2 id="mod-seo">درباره این پروژه آموزشی</h2>
        <p>
          این صفحه بازسازی غیررسمی و آموزشی ساختار صفحه اصلی یک فروشگاه اینترنتی کالای دیجیتال است. داده‌ها از یک نمونه
          ذخیره‌شده‌ی آموزشی گرفته شده‌اند و قیمت یا موجودی زنده نیستند. نام‌ها و نشان‌های تجاری متعلق به صاحبان
          آن‌هاست.
        </p>
      </div>
    </section>
  );
}
