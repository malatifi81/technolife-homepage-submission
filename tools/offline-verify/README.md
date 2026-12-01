# راستی‌آزمایی آفلاین

وقتی Next.js/Vitest/axe در دسترس نیستند (محیط بدون شبکه)، این ابزارها منطق و رابط را با esbuild + React + Playwright اجرا می‌کنند.
**جایگزین `npm run validate` و `next build` نیست**؛ فقط شواهدی از رفتار واقعی در مرورگر می‌دهد.

نیازها: Node ≥ 20، پکیج‌های `esbuild`، `react`، `react-dom`، `playwright`، `tsx` و یک Chromium نصب‌شده.
متغیرها: `ESBUILD` (مسیر `esbuild/lib/main.js`)، `PW` (مسیر پکیج `playwright`)، `PLAYWRIGHT_BROWSERS_PATH`.
اجرا: `node tools/offline-verify/run.mjs` — سایت را می‌سازد، سرو می‌کند و `browser-checks.cjs` را اجرا می‌کند.
شیم `vitest-shim.cjs` فقط برای اجرای تست‌های `src/tests/*.test.ts` با `tsx` است (`describe/it/expect` ساده).
