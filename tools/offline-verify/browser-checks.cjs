const { chromium } = require(process.env.PW || 'playwright');
const results = []; const ok = (n, c, d = '') => { results.push([c ? 'PASS' : 'FAIL', n, d]); };
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fa-IR' });
  const page = await ctx.newPage();
  const errors = []; page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.type() + ': ' + m.text())); page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  await page.goto('http://localhost:3100/'); await page.waitForTimeout(800);
  ok('RTL + lang', (await page.getAttribute('html', 'dir')) === 'rtl' && (await page.getAttribute('html', 'lang')) === 'fa');
  ok('exactly one h1', (await page.locator('h1').count()) === 1);
  for (const t of ['تکنو تایم', 'تکنوآف', 'پرچمداران هوشمند', 'لپ‌تاپ‌ها', 'لوازم خانگی', 'لوازم جانبی منتخب', 'ابزارآلات', 'کامپیوتر و تجهیزات', 'برندهای منتخب', 'از وبلاگ'])
    ok('section heading: ' + t, (await page.getByRole('heading', { name: t, exact: true }).count()) >= 1);
  ok('footer landmark', await page.getByRole('contentinfo').isVisible());
  // fonts
  const font = await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + f.weight); });
  ok('Vazirmatn loaded', font.some(f => f.includes('Vazirmatn')), font.join(','));
  // hydration/console cleanliness
  ok('no console errors/warnings after load (incl. hydration, StrictMode)', errors.length === 0, errors.slice(0, 3).join(' | '));
  // search
  const input = page.getByRole('combobox');
  await input.fill('گوشي'); await page.waitForTimeout(150);
  ok('search shows options (Arabic ya normalized)', (await page.getByRole('option').count()) > 0, String(await page.getByRole('option').count()));
  ok('aria-expanded true while panel visible', (await input.getAttribute('aria-expanded')) === 'true');
  ok('no button nested in option', (await page.locator('[role=option] button').count()) === 0);
  await input.press('ArrowDown'); ok('activedescendant set on ArrowDown', !!(await input.getAttribute('aria-activedescendant')));
  await input.press('Escape'); ok('Escape closes panel', (await page.getByRole('listbox').count()) === 0 && (await input.getAttribute('aria-expanded')) === 'false');
  await input.fill('xyzxyz'); ok('no-results state', await page.getByText('نتیجه‌ای برای').isVisible());
  await page.getByRole('button', { name: 'پاک‌کردن جستجو' }).click(); ok('clear works', (await input.inputValue()) === '');
  // add via search with keyboard
  await input.fill('گوشی'); await input.press('ArrowDown'); await input.press('Enter');
  ok('Enter adds to cart + SR announcement', /به سبد خرید اضافه شد/.test(await page.locator('header [role=status]').last().innerText()));
  // cart
  await page.getByRole('button', { name: /^سبد خرید،/ }).click();
  const dlg = page.getByRole('dialog', { name: 'سبد خرید' });
  ok('cart dialog lists 1 item', (await dlg.getByRole('listitem').count()) === 1);
  ok('focus moved into dialog', await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]')));
  for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
  ok('focus trapped in dialog after 12 Tabs', await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]')));
  ok('body scroll locked', (await page.evaluate(() => document.body.style.overflow)) === 'hidden');
  await dlg.getByRole('button', { name: /^افزایش/ }).click(); ok('increment → ۲', (await dlg.getByTestId('qty').innerText()) === '۲');
  await dlg.getByRole('button', { name: /^کاهش/ }).click(); ok('decrement → ۱', (await dlg.getByTestId('qty').innerText()) === '۱');
  const sub = await dlg.locator('b').last().innerText(); ok('subtotal shows Persian price', /[۰-۹]/.test(sub), sub);
  await page.keyboard.press('Escape'); ok('Escape closes dialog', (await page.getByRole('dialog').count()) === 0);
  ok('focus restored to cart button', await page.evaluate(() => (document.activeElement?.getAttribute('aria-label') || '').startsWith('سبد خرید')));
  ok('body scroll unlocked', (await page.evaluate(() => document.body.style.overflow)) === '');
  // persistence + StrictMode safety + tamper resistance
  await page.reload(); await page.waitForTimeout(600);
  await page.getByRole('button', { name: /^سبد خرید،/ }).click();
  ok('cart restored after reload (StrictMode on)', (await page.getByRole('dialog').getByRole('listitem').count()) === 1);
  const stored = await page.evaluate(() => localStorage.getItem('technolife-homepage:cart:v2')); ok('storage holds only {id,qty}', /^\[\{"id":"[^"]+","qty":\d+\}\]$/.test(stored || ''), stored);
  await page.keyboard.press('Escape');
  await page.evaluate(() => localStorage.setItem('technolife-homepage:cart:v2', JSON.stringify([{ id: 'ghost', qty: 3 }, { product: { price: 1 }, quantity: 9 }, { id: 'x', qty: NaN }])));
  await page.reload(); await page.waitForTimeout(500);
  ok('tampered storage ignored (badge absent)', (await page.locator('button[aria-label^="سبد خرید،"]').getAttribute('aria-label')) === 'سبد خرید، ۰ کالا');
  await page.getByRole('button', { name: /^سبد خرید،/ }).click(); ok('empty cart state', await page.getByText('سبد خرید شما خالی است.').isVisible()); await page.keyboard.press('Escape');
  // add from card + limit
  const addBtn = page.getByRole('button', { name: /^افزودن .* به سبد$/ }).first(); await addBtn.click(); await addBtn.click();
  ok('card button shows in-cart count', /در سبد/.test(await addBtn.innerText()), await addBtn.innerText());
  // wishlist
  await page.getByRole('button', { name: /به علاقه‌مندی‌ها$/ }).first().click();
  ok('wishlist toggle pressed', (await page.locator('button[aria-pressed=true][aria-label*="علاقه‌مندی"]').count()) >= 1);
  await page.getByRole('button', { name: /^علاقه‌مندی‌ها،/ }).click(); ok('wishlist drawer lists item', (await page.getByRole('dialog').getByRole('listitem').count()) === 1); await page.keyboard.press('Escape');
  // hero
  const hero = page.getByRole('group', { name: /^\S+ از \S+$/ }); const l0 = await hero.getAttribute('aria-label');
  await page.getByRole('button', { name: 'اسلاید بعدی' }).click(); ok('hero next changes slide', (await hero.getAttribute('aria-label')) !== l0);
  await page.getByRole('button', { name: 'اسلاید قبلی' }).click(); ok('hero prev returns', (await hero.getAttribute('aria-label')) === l0);
  const pause = page.getByRole('button', { name: /توقف پخش خودکار/ }); await pause.click(); ok('pause control toggles', (await page.getByRole('button', { name: 'پخش خودکار' }).getAttribute('aria-pressed')) === 'true');
  const dot = await page.locator('button[aria-label^="اسلاید "][aria-current]').first().boundingBox(); ok('slider dots hit target ≥ 24px', dot.width >= 24 && dot.height >= 24, `${dot.width}x${dot.height}`);
  // timer
  const t1 = await page.getByRole('timer').first().innerText(); await page.waitForTimeout(2100); const t2 = await page.getByRole('timer').first().innerText();
  ok('techno-time timer counts down', t1 !== t2 && /^[۰-۹]{2}:[۰-۹]{2}:[۰-۹]{2}$/.test(t2), `${t1} → ${t2}`);
  // rail buttons
  const rail = page.getByRole('group', { name: 'پرچمداران هوشمند' }); await rail.scrollIntoViewIfNeeded();
  const prev = page.getByRole('button', { name: 'پرچمداران هوشمند: قبلی' }); const next = page.getByRole('button', { name: 'پرچمداران هوشمند: بعدی' });
  ok('rail: prev disabled at start', await prev.isDisabled()); const s0 = await rail.evaluate(e => e.scrollLeft);
  await next.click(); await page.waitForTimeout(700); const s1 = await rail.evaluate(e => e.scrollLeft); ok('rail next scrolls (RTL)', s1 !== s0, `${s0} → ${s1}`);
  ok('rail: prev enabled after scrolling', await prev.isEnabled());
  await rail.focus(); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(600); ok('rail keyboard ArrowRight scrolls back', (await rail.evaluate(e => e.scrollLeft)) !== s1);
  // links
  const bad = await page.evaluate(() => [...document.querySelectorAll('a[href]')].filter(a => { const h = a.getAttribute('href'); const inFooter = !!a.closest('footer'); return !(h === '#main' || h === './' || (inFooter && /^(https:\/\/example\.com|tel:|mailto:)/.test(h))); }).map(a => a.getAttribute('href')));
  ok('all links: body internal only; footer example.com/tel/mailto (no href="#")', bad.length === 0, bad.slice(0, 3).join(','));
  const unsafe = await page.evaluate(() => [...document.querySelectorAll('a[target=_blank]')].filter(a => !/noopener/.test(a.rel) || !/noreferrer/.test(a.rel)).length); ok('external links have rel noopener noreferrer', unsafe === 0);
  ok('ids referenced by aria-labelledby exist & have no spaces', await page.evaluate(() => [...document.querySelectorAll('[aria-labelledby]')].every(e => e.getAttribute('aria-labelledby').split(/\s+/).length === 1 && document.getElementById(e.getAttribute('aria-labelledby')))));
  // mega menu
  const mega = page.getByRole('button', { name: /دسته‌بندی محصولات/ }); await mega.click(); await page.locator('#mega-list').waitFor({ state: 'visible', timeout: 2000 }).catch(() => {}); ok('mega opens via click', (await page.locator('#mega-list li').count()) === 22 && await page.locator('#mega-list').isVisible());
  await page.keyboard.press('Escape'); await page.locator('#mega-list').waitFor({ state: 'hidden', timeout: 2000 }).catch(() => {}); ok('mega closes on Escape & focus returns', !(await page.locator('#mega-list').isVisible()) && (await page.evaluate(() => document.activeElement?.textContent?.includes('دسته‌بندی'))));
  ok('footer has contact, social and related-service sections', (await page.locator('footer a[href^="tel:"]').count()) === 3 && (await page.locator('footer a[href^="mailto:"]').count()) === 1 && (await page.locator('footer a[href="https://example.com/instagram"]').count()) === 1);
  const ssrHtml = await (await page.request.get('http://localhost:3100/')).text();
  ok('SSR html and hydrated page agree on struck-through old prices', (ssrHtml.match(/<s>/g) || []).length === (await page.locator('s').count()), `${(ssrHtml.match(/<s>/g) || []).length} vs ${await page.locator('s').count()}`);
  // viewports
  for (const [n, w, h] of [['desktop', 1440, 900], ['laptop', 1366, 768], ['tablet', 768, 1024], ['mobile', 390, 844], ['small', 375, 812]]) {
    await page.setViewportSize({ width: w, height: h }); await page.goto('http://localhost:3100/'); await page.waitForTimeout(700);
    const ov = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth - document.documentElement.clientWidth, body: document.body.scrollWidth - document.body.clientWidth, wide: [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('[class*=railScroll]') && !e.closest('[class*=mega]') && !e.closest('[class*=links]'); }).length }));
    ok(`${n} ${w}x${h}: no horizontal overflow`, ov.doc <= 0 && ov.body <= 0, JSON.stringify(ov));
    await page.screenshot({ path: `.offline-site/shot-${n}.png`, fullPage: false });
    if (n === 'desktop') await page.screenshot({ path: '.offline-site/shot-desktop-full.png', fullPage: true });
  }
  // mobile menu
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('http://localhost:3100/'); await page.waitForTimeout(500);
  ok('mobile: nav hidden initially', !(await page.locator('#main-nav').isVisible()));
  await page.getByRole('button', { name: 'منوی دسته‌بندی' }).click(); ok('mobile: burger opens nav', await page.locator('#main-nav').isVisible() && (await page.getByRole('button', { name: 'منوی دسته‌بندی' }).getAttribute('aria-expanded')) === 'true');
  // reduced motion
  const rm = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } }); const p2 = await rm.newPage(); await p2.goto('http://localhost:3100/'); await p2.waitForTimeout(500);
  const a = await p2.getByRole('group', { name: /^\S+ از \S+$/ }).getAttribute('aria-label'); await p2.waitForTimeout(6800); ok('reduced-motion: no autoplay', (await p2.getByRole('group', { name: /^\S+ از \S+$/ }).getAttribute('aria-label')) === a);
  // autoplay when allowed
  const p3 = await ctx.newPage(); await p3.setViewportSize({ width: 1440, height: 900 }); await p3.goto('http://localhost:3100/'); await p3.waitForTimeout(500);
  const b0 = await p3.getByRole('group', { name: /^\S+ از \S+$/ }).getAttribute('aria-label'); await p3.mouse.move(5, 5); await p3.waitForTimeout(6600); ok('autoplay advances when motion allowed', (await p3.getByRole('group', { name: /^\S+ از \S+$/ }).getAttribute('aria-label')) !== b0);
  const total = results.length, fails = results.filter(r => r[0] === 'FAIL');
  for (const r of results) console.log(r[0], '-', r[1], r[2] ? `[${r[2]}]` : '');
  console.log(`\n${total - fails.length}/${total} passed`);
  await browser.close();
})().catch(e => { console.error('HARNESS ERROR', e); process.exit(1); });
