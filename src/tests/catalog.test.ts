import { describe, expect, it } from 'vitest';
import { categories, footerContact, footerGroups, footerLogos, footerSocial, modules, products } from '@/data';
import { MAX_QTY, maxQtyFor, productById, productsByIds, promoBar, quickLinks } from '@/data';
import { isPromoActive } from '@/utils/promo';
import { glyphFor } from '@/utils/glyph';

const okHref = (h: string) => h === '' || h.startsWith('https://example.com') || /^(tel|mailto):/.test(h);
const REAL_BRANDS = [
  'سامسونگ',
  'اپل',
  'آیفون',
  'شیائومی',
  'ایسوس',
  'لنوو',
  'سونی',
  'تکنولایف',
  'Samsung',
  'Apple',
  'Xiaomi',
];

describe('sample catalog integrity', () => {
  it('has unique product ids and sane prices', () => {
    expect(products).toHaveLength(86);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    for (const p of products) {
      expect(p.price).toBeGreaterThan(0);
      expect(p.salePrice).toBeGreaterThan(0);
      expect(p.salePrice <= p.price).toBe(true);
      expect(Number.isInteger(p.stock) && p.stock >= 0).toBe(true);
      expect(p.name.length).toBeGreaterThan(5);
    }
  });
  it('contains sold-out, low-stock and purchasable products so every UI state is reachable', () => {
    expect(products.filter((p) => p.stock === 0)).toHaveLength(3);
    expect(products.filter((p) => p.stock > 0 && p.stock <= 3)).toHaveLength(6);
    expect(products.some((p) => p.stock > 3)).toBe(true);
  });
  it('is synthetic: no real brand or store names anywhere in products, modules or footer', () => {
    const text = JSON.stringify([
      products,
      modules,
      footerGroups,
      footerSocial,
      footerContact,
      footerLogos,
      categories,
    ]);
    for (const b of REAL_BRANDS) expect(text.includes(b)).toBe(false);
  });
  it('absolute deadlines are in 2027 and rolling promotions only belong to the techno-time module', () => {
    const lo = Date.parse('2027-01-01T00:00:00Z');
    const hi = Date.parse('2028-01-01T00:00:00Z');
    for (const p of products) if (p.deadline !== null) expect(p.deadline >= lo && p.deadline < hi).toBe(true);
    const tt = modules.find((m) => m.variant === 'technoTime')!;
    const rolling = products.filter((p) => p.rollingHours !== undefined).map((p) => p.id);
    expect(rolling.length > 0).toBe(true);
    for (const id of rolling) expect(tt.productIds!.includes(id)).toBe(true);
  });
  it('techno-time promotions are active at every hour of any day, absolute ones start active', () => {
    for (const iso of [
      '2026-11-22T00:00:00Z',
      '2026-11-22T13:30:00Z',
      '2027-03-05T23:59:00Z',
      '2030-01-01T12:00:00Z',
    ]) {
      const rolling = products.filter((p) => p.rollingHours !== undefined && p.salePrice < p.price);
      for (const p of rolling) expect(isPromoActive(p, Date.parse(iso))).toBe(true);
    }
    const early = products.filter((p) => p.salePrice < p.price && p.rollingHours === undefined);
    for (const p of early) expect(isPromoActive(p, Date.parse('2026-12-31T00:00:00Z'))).toBe(true);
  });
  it('modules are ordered, unique and reference existing products', () => {
    const orders = modules.map((m) => m.order);
    expect([...orders].sort((a, b) => a - b)).toEqual(orders);
    expect(modules).toHaveLength(24);
    expect(new Set(modules.map((m) => m.id)).size).toBe(modules.length);
    for (const m of modules) for (const id of m.productIds ?? []) expect(productById(id)).toBeTruthy();
  });
  it('every product gets a meaningful icon (no generic fallback)', () => {
    for (const p of products) expect(glyphFor(`${p.name} ${p.group}`) === 'tag').toBe(false);
  });
  it('desktop-only: no mobile/app variants rendered', () => {
    for (const m of modules) expect(/Mobile|App$/.test(m.source)).toBe(false);
  });
  it('every link is empty, an example.com sample link, tel: or mailto:', () => {
    for (const m of modules) {
      expect(okHref(m.href ?? '')).toBe(true);
      for (const b of m.banners ?? []) expect(okHref(b.href)).toBe(true);
    }
    for (const g of footerGroups) for (const l of g.links) expect(okHref(l.href)).toBe(true);
    for (const c of categories) expect(okHref(c.href)).toBe(true);
  });
  it('covers the expected module kinds and variants', () => {
    const kinds = new Set(modules.map((m) => m.kind));
    const expected = ['hero', 'circles', 'carousel', 'bannerRow', 'fullBanner', 'brands', 'articles'];
    for (const k of expected) expect(kinds.has(k as never)).toBe(true);
    expect(modules.filter((m) => m.variant === 'technoTime')).toHaveLength(1);
    expect(modules.filter((m) => m.variant === 'technoOff')).toHaveLength(1);
  });
  it('has 22 categories and six footer groups', () => {
    expect(categories).toHaveLength(22);
    expect(footerGroups).toHaveLength(6);
  });
  it('renders complete footer data: contact, social media and related services', () => {
    expect(footerSocial).toHaveLength(4);
    expect(footerLogos).toHaveLength(3);
    for (const l of [...footerSocial, ...footerLogos]) expect(l.href.startsWith('https://example.com')).toBe(true);
    const phones = footerContact.find((c) => c.title === 'تلفن');
    const mail = footerContact.find((c) => c.title === 'ایمیل');
    expect(phones!.items).toHaveLength(3);
    for (const i of phones!.items) expect(/^tel:[\d+-]+$/.test(i.href)).toBe(true);
    expect(mail!.items[0].href.startsWith('mailto:')).toBe(true);
  });

  it('data helpers: lookup, purchase limit and sample strings', () => {
    const [first] = products;
    expect(productById(first.id)).toBe(first);
    expect(productById('nope')).toBe(undefined);
    expect(productsByIds([first.id, 'nope']).map((p) => p.id)).toEqual([first.id]);
    expect(maxQtyFor('nope')).toBe(0);
    const soldOut = products.find((p) => p.stock === 0)!;
    expect(maxQtyFor(soldOut.id)).toBe(0);
    const plenty = products.find((p) => p.stock > MAX_QTY)!;
    expect(maxQtyFor(plenty.id)).toBe(MAX_QTY);
    expect(promoBar.length > 0 && quickLinks.length === 6).toBe(true);
    for (const l of quickLinks) expect(l.href).toBe('');
  });
});
