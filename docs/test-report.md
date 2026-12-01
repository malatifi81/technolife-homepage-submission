# گزارش آزمون — v4.0.0

**محیط ساخت:** بدون شبکه. Next.js، Vitest، RTL، axe، ESLint و Prettier نصب نبودند. به‌جای آن‌ها: TypeScript 6.0.3 (با stub)، `tsx` + شیم، Node test coverage، esbuild + React 19 (SSR و hydrate با `StrictMode`)، Playwright 1.63 + Chromium.

## اجراشده و نتیجه

| سطح                                                   | ابزار                        | نتیجه                                                                                                 |
| ----------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| واحد (۸ فایل)                                         | tsx + شیم                    | **۵۷ از ۵۷** (announce 1، cart 9، catalog 13، format 11، glyph 3، promo/clock 11، roving 3، search 6) |
| پوشش (منطق، `src/utils`، `cartReducer`، `data/index`) | Node test coverage           | **خط ۹۸٫۹٪، شاخه ۹۱٫۰٪، تابع ۸۷٫۵٪**                                                                  |
| Typecheck                                             | tsc 6.0.3 + stub             | منطق: strict بدون خطا؛ کل فایل‌ها: بدون خطا با `noImplicitAny=false`                                  |
| E2E (`e2e/home.spec.ts`)                              | ران‌ر واقعی Playwright       | **۵۹ پاس، ۱ skip عمدی** (۲۰ سناریو × ۳ viewport)                                                      |
| بررسی مرورگر                                          | `tools/offline-verify`       | **۶۵ از ۶۵**                                                                                          |
| bisect                                                | worktree برای هر commit جدید | همه بیلد می‌شوند و تست واحدشان پاس است                                                                |

> E2E روی باندل esbuild (SSR + hydrate) اجرا شد، **نه** روی `next build`.

## نوشته‌شده ولی اجرانشده

`ProductCard.test.tsx` (۴ تست RTL/jsdom)، `e2e/a11y.spec.ts` (axe)، `npm run lint`، `npm run format:check`، `next build`، `vitest --coverage`، Firefox/WebKit، Lighthouse، `npm audit`، Gitleaks.

## یافته‌های اجرای واقعی در این دور

نسخه‌ی اولیه‌ی داده‌ی نمونه هنوز دو لینک و یک شعار با برند واقعی در `data/index.ts` داشت (تست لینک آن را گرفت)؛ انتخابگر دکمه‌ی قلب در تست؛ عبارت‌منظم دوباره‌escape‌شده؛ ناموجودها در نتایج جستجو؛ stubهای تایپ.
