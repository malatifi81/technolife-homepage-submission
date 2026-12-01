import { expect, test, type Page } from '@playwright/test';

const CART_KEY = 'technolife-homepage:cart:v2';
const SLIDE = /^\S+ از \S+$/;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeAttached();
});

const cartButton = (page: Page) => page.getByRole('button', { name: /^سبد خرید،/ });

test('loads with RTL, one h1, real sections and a clean console', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(`${m.type()}: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  await page.reload();
  await page.waitForTimeout(500);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page).toHaveTitle(/Technolife Homepage/);
  const sections = [
    'تکنو تایم',
    'تکنوآف',
    'پرچمداران هوشمند',
    'لپ‌تاپ‌ها',
    'لوازم خانگی',
    'لوازم جانبی منتخب',
    'ابزارآلات',
    'کامپیوتر و تجهیزات',
    'برندهای منتخب',
    'از وبلاگ',
  ];
  for (const name of sections) {
    await expect(page.getByRole('heading', { name, exact: true })).toHaveCount(1);
  }
  await expect(page.getByRole('contentinfo')).toBeVisible();
  expect(problems).toEqual([]);
});

test('search: results, keyboard, no-results, clear, escape', async ({ page }) => {
  const input = page.getByRole('combobox');
  await input.fill('گوشي'); // ی عربی نرمال می‌شود
  await expect(page.getByRole('option').first()).toBeVisible();
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[role=option] button')).toHaveCount(0);
  await input.press('ArrowDown');
  await expect(input).toHaveAttribute('aria-activedescendant', /sr-0/);
  await input.press('Escape');
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await input.fill('xyzxyz');
  await expect(page.getByText('نتیجه‌ای برای')).toBeVisible();
  await page.getByRole('button', { name: 'پاک‌کردن جستجو' }).click();
  await expect(input).toHaveValue('');
});

test('cart: add via keyboard, quantity, subtotal, persistence, empty state', async ({ page }) => {
  const input = page.getByRole('combobox');
  await input.fill('گوشی');
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(page.locator('header [role=status]').last()).toContainText('به سبد خرید اضافه شد');

  await cartButton(page).click();
  const dialog = page.getByRole('dialog', { name: 'سبد خرید' });
  await expect(dialog.getByRole('listitem')).toHaveCount(1);
  await expect(dialog.getByTestId('qty')).toHaveText('۱');
  await dialog.getByRole('button', { name: /^افزایش/ }).click();
  await expect(dialog.getByTestId('qty')).toHaveText('۲');
  await dialog.getByRole('button', { name: /^کاهش/ }).click();
  await expect(dialog.getByTestId('qty')).toHaveText('۱');

  // فوکوس در دیالوگ می‌ماند و قفل اسکرول فعال است
  for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
  expect(await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]'))).toBe(true);
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(cartButton(page)).toBeFocused();

  // ماندگاری (با StrictMode فعال در dev هم پاک نمی‌شود) و ذخیره‌ی فقط {id, qty}
  await page.reload();
  await cartButton(page).click();
  await expect(page.getByRole('dialog').getByRole('listitem')).toHaveCount(1);
  const stored = await page.evaluate((k) => window.localStorage.getItem(k), CART_KEY);
  expect(stored).toMatch(/^\[\{"id":"[^"]+","qty":\d+\}\]$/);
  await page.getByRole('dialog').getByRole('button', { name: /^حذف/ }).click();
  await expect(page.getByText('سبد خرید شما خالی است.')).toBeVisible();
});

test('cart ignores tampered localStorage', async ({ page }) => {
  const tampered = [
    { id: 'ghost', qty: 3 },
    { product: { price: 1 }, quantity: 9 },
    { id: 'x', qty: NaN },
  ];
  await page.evaluate(([k, v]) => window.localStorage.setItem(k, v), [CART_KEY, JSON.stringify(tampered)]);
  await page.reload();
  await expect(cartButton(page)).toHaveAttribute('aria-label', 'سبد خرید، ۰ کالا');
});

test('product card: in-cart count and wishlist', async ({ page }) => {
  const add = page.getByRole('button', { name: /^افزودن .* به سبد$/ }).first();
  await add.click();
  await add.click();
  await expect(add).toContainText('در سبد (۲)');
  await page
    .getByRole('button', { name: /به علاقه‌مندی‌ها$/ })
    .first()
    .click();
  await page.getByRole('button', { name: /^علاقه‌مندی‌ها،/ }).click();
  await expect(page.getByRole('dialog').getByRole('listitem')).toHaveCount(1);
});

test('accessibility: re-announced additions, drawer beside trigger, skippable rails', async ({ page }) => {
  const add = page.getByRole('button', { name: /^افزودن .* به سبد$/ }).first();
  const status = page.locator('header [role=status]').last();
  await add.click();
  const first = await status.innerText();
  await add.click();
  const second = await status.innerText();
  expect(first).not.toBe(second);
  expect(second).toContain('تعداد: ۲');

  const trigger = await cartButton(page).boundingBox();
  await cartButton(page).click();
  const dialog = await page.getByRole('dialog').boundingBox();
  const vw = page.viewportSize()!.width;
  expect(Math.abs(dialog!.x - trigger!.x)).toBeLessThan(vw / 2); // سمت چپِ RTL، کنار دکمه
  await page.keyboard.press('Escape');

  const skip = page.getByRole('button', { name: /^رد شدن از «پرچمداران هوشمند»/ });
  await skip.focus();
  await skip.press('Enter');
  await expect(page.getByText('پایان «پرچمداران هوشمند»')).toBeFocused();
});

test('layout: compact sticky header, aligned product buttons, single-line nav on tablet', async ({ page }) => {
  const vp = page.viewportSize()!;
  await page.evaluate(() => window.scrollTo(0, 1200));
  const header = await page.locator('header').first().boundingBox();
  const visible = header!.y + header!.height; // بخش دیدنی هدر چسبان (پیام تبلیغاتی بیرون رفته است)
  expect(visible / vp.height).toBeLessThan(0.17);
  await page.evaluate(() => window.scrollTo(0, 0));
  const rail = page.getByRole('group', { name: 'پرچمداران هوشمند' });
  await rail.scrollIntoViewIfNeeded();
  const buttons = await rail
    .getByRole('button', { name: /به سبد$/ })
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().bottom)));
  const firstRow = buttons.slice(0, 3);
  expect(new Set(firstRow).size).toBe(1); // کف دکمه‌ها هم‌تراز است
  if (vp.width >= 768) {
    await page.evaluate(() => window.scrollTo(0, 0));
    const mega = await page.getByRole('button', { name: /دسته‌بندی محصولات/ }).boundingBox();
    expect(mega!.height).toBeLessThan(60); // دو خطی نمی‌شود
  }
});

test('ssr: server HTML and hydrated page agree on promotions (no stale prices)', async ({ page, request }) => {
  const html = await (await request.get('/')).text();
  const serverOldPrices = (html.match(/<s>/g) ?? []).length;
  const hydrated = await page.locator('s').count();
  expect(serverOldPrices).toBe(hydrated);
});

test('sold-out products are clearly marked and cannot be added', async ({ page }) => {
  const soldOut = page.getByRole('button', { name: /ناموجود$/ });
  await expect(soldOut.first()).toBeDisabled();
  const card = page.locator('article', { has: soldOut.first() });
  await expect(card.getByText('ناموجود').first()).toBeVisible();
});

test('rails use a roving tabindex and the page keeps a small number of tab stops', async ({ page }) => {
  const rail = page.getByRole('group', { name: 'پرچمداران هوشمند' });
  await rail.scrollIntoViewIfNeeded();
  const tabbable = rail.locator('[data-rail-item] :is(a, button)[tabindex="0"]');
  expect(await tabbable.count()).toBeLessThanOrEqual(2); // فقط کارت فعال
  await rail.locator('[data-rail-item]').first().getByRole('button').first().focus();
  await page.keyboard.press('ArrowLeft'); // RTL: بعدی
  const second = rail.locator('[data-rail-item]').nth(1);
  expect(await second.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('End');
  const count = await rail.locator('[data-rail-item]').count();
  expect(
    await rail
      .locator('[data-rail-item]')
      .nth(count - 1)
      .evaluate((el) => el.contains(document.activeElement)),
  ).toBe(true);
  const stops = await page.evaluate(
    () =>
      [...document.querySelectorAll<HTMLElement>('a[href],button,input,[tabindex]')].filter(
        (e) => e.tabIndex >= 0 && !(e as HTMLButtonElement).disabled && e.offsetParent !== null,
      ).length,
  );
  expect(stops).toBeLessThan(200);
});

test('help button opens a modal guide and returns focus', async ({ page }) => {
  const help = page.getByRole('button', { name: 'راهنمای نمونه آموزشی' });
  await help.click();
  const dialog = page.getByRole('dialog', { name: 'راهنمای نمونه آموزشی' });
  await expect(dialog.getByText('میانبرهای صفحه‌کلید')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(help).toBeFocused();
});

test('hero: next/prev, pause control, 24px targets', async ({ page }) => {
  const slide = page.getByRole('group', { name: SLIDE });
  const first = await slide.getAttribute('aria-label');
  if (page.viewportSize()!.width >= 768) await page.getByRole('button', { name: 'اسلاید بعدی' }).click();
  else
    await page
      .getByRole('button', { name: /^اسلاید [^بق]/ })
      .nth(1)
      .click(); // موبایل: فقط نقطه‌ها
  await expect(slide).not.toHaveAttribute('aria-label', first ?? '');
  const pause = page.getByRole('button', { name: 'توقف پخش خودکار' });
  await pause.click();
  await expect(page.getByRole('button', { name: 'پخش خودکار' })).toHaveAttribute('aria-pressed', 'true');
  const box = await page.locator('button[aria-label^="اسلاید "][aria-current]').first().boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(24);
  expect(box!.height).toBeGreaterThanOrEqual(24);
});

test('techno-time timer counts down', async ({ page }) => {
  const timer = page.getByRole('timer').first();
  await expect(timer).toHaveText(/^[۰-۹]{2}:[۰-۹]{2}:[۰-۹]{2}$/);
  const a = await timer.innerText();
  await expect.poll(async () => timer.innerText(), { timeout: 5000 }).not.toBe(a);
});

test('product rail: RTL scrolling, edge states and keyboard', async ({ page, isMobile }) => {
  const rail = page.getByRole('group', { name: 'پرچمداران هوشمند' });
  await rail.scrollIntoViewIfNeeded();
  const prev = page.getByRole('button', { name: 'پرچمداران هوشمند: قبلی' });
  const next = page.getByRole('button', { name: 'پرچمداران هوشمند: بعدی' });
  test.skip(!!isMobile || (page.viewportSize()?.width ?? 0) < 768, 'دکمه‌های ریل در موبایل مخفی‌اند');
  await expect(prev).toBeDisabled();
  const before = await rail.evaluate((e) => e.scrollLeft);
  await next.click();
  await expect.poll(() => rail.evaluate((e) => e.scrollLeft)).not.toBe(before);
  await expect(prev).toBeEnabled();
  const mid = await rail.evaluate((e) => e.scrollLeft);
  await rail.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => rail.evaluate((e) => e.scrollLeft)).not.toBe(mid);
});

test('footer: link groups, contact, social media and related services', async ({ page }) => {
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByRole('navigation')).toHaveCount(6);
  await expect(footer.getByRole('heading', { name: 'ارتباط با ما' })).toBeVisible();
  await expect(footer.locator('a[href^="tel:"]')).toHaveCount(3);
  await expect(footer.locator('a[href^="mailto:"]')).toHaveCount(1);
  await expect(footer.getByRole('heading', { name: 'شبکه‌های اجتماعی' })).toBeVisible();
  await expect(footer.locator('a[href="https://example.com/instagram"]')).toHaveCount(1);
  await expect(footer.getByRole('heading', { name: 'سرویس‌های مرتبط' })).toBeVisible();
  for (const a of await footer.locator('a[href^="https://"]').all()) await expect(a).toHaveAttribute('rel', /noopener/);
  const local = footer.locator('a[href^="tel:"], a[href^="mailto:"]');
  for (const a of await local.all()) await expect(a).not.toHaveAttribute('target', /.*/);
});

test('footer: contact links meet the 24px minimum target size (WCAG 2.5.8)', async ({ page }) => {
  for (const a of await page.getByRole('contentinfo').locator('a[href^="tel:"], a[href^="mailto:"]').all()) {
    const box = await a.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(24);
  }
});

test('links: only safe schemes, external links are safe, aria ids valid', async ({ page }) => {
  const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href') ?? ''));
  // داده‌ی نمونه: بدنه فقط لینک داخلی دارد؛ فوتر علاوه بر آن tel/mailto و نمونه‌های example.com
  const body = await page.$$eval('main a[href], header a[href], nav a[href]', (as) =>
    as.map((a) => a.getAttribute('href') ?? ''),
  );
  for (const h of body) expect(h === '#main' || h === './').toBe(true);
  for (const h of hrefs)
    expect(h === '#main' || h === './' || /^(https:\/\/example\.com|tel:|mailto:)/.test(h)).toBe(true);

  const unsafe = await page.$$eval(
    'a[target=_blank]',
    (anchors) =>
      anchors.filter((anchor) => {
        const rel = anchor.getAttribute('rel') ?? '';

        return !/\bnoopener\b/i.test(rel) || !/\bnoreferrer\b/i.test(rel);
      }).length,
  );

  expect(unsafe).toBe(0);
  const ok = await page.$$eval('[aria-labelledby]', (els) =>
    els.every((e) => {
      const id = e.getAttribute('aria-labelledby')!;
      return /^\S+$/.test(id) && !!document.getElementById(id);
    }),
  );
  expect(ok).toBe(true);
});

test('navigation: category menu (desktop) / burger menu (mobile)', async ({ page }) => {
  const width = page.viewportSize()!.width;
  if (width >= 768) {
    const btn = page.getByRole('button', { name: /دسته‌بندی محصولات/ });
    await btn.click();
    await expect(page.locator('#mega-list li')).toHaveCount(22);
    await page.keyboard.press('Escape');
    await expect(page.locator('#mega-list')).toBeHidden();
    await expect(btn).toBeFocused();
  } else {
    await expect(page.locator('#main-nav')).toBeHidden();
    const burger = page.getByRole('button', { name: 'منوی دسته‌بندی' });
    await burger.click();
    await expect(burger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#main-nav')).toBeVisible();
  }
});

test('responsive: no horizontal overflow at all required viewports', async ({ page }) => {
  for (const [w, h] of [
    [1440, 900],
    [1366, 768],
    [768, 1024],
    [390, 844],
    [375, 812],
  ]) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/');
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `${w}x${h}`).toBeLessThanOrEqual(0);
    await page.screenshot({ path: `test-results/viewport-${w}x${h}.png` });
  }
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('hero does not autoplay', async ({ page }) => {
    const slide = page.getByRole('group', { name: SLIDE });
    const a = await slide.getAttribute('aria-label');
    await page.waitForTimeout(6800);
    await expect(slide).toHaveAttribute('aria-label', a ?? '');
  });
});
