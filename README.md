# Technolife Homepage — نسخه ۴٫۰٫۰ (پروژه آموزشی)

بازسازی **غیررسمی و آموزشی** ساختار صفحه‌ی اصلی یک فروشگاه اینترنتی کالای دیجیتال با Next.js (Pages Router)، React و TypeScript.
این پروژه با هیچ فروشگاه یا شرکتی ارتباط ندارد. **همه‌ی داده‌ها ساختگی‌اند**؛ پرداخت و ورود واقعی وجود ندارد.

![نمای دسکتاپ](docs/screenshots/home-1440x900.png)

## امکانات

- **داده‌محور:** ۲۴ ماژول صفحه به ترتیب ساختار مرجع، ۸۶ محصول ساختگی (قطعی، `scripts/generate-sample-catalog.py`)، ۲۲ دسته، فوتر کامل.
- **ساعت واقعی و SSR هم‌خوان:** `getServerSideProps` زمان سرور را می‌دهد؛ تخفیف منقضی نمایش داده نمی‌شود. `NEXT_PUBLIC_CLOCK_START` فقط برای دمو/تست قطعی.
- **جستجو:** چندکلمه‌ای، نرمال‌سازی ی/ک/ارقام/نیم‌فاصله، ناموجود آخر، کیبورد، اعلان صفحه‌خوان.
- **سبد و علاقه‌مندی:** ذخیره‌ی فقط `{id, qty}` با اعتبارسنجی؛ دیالوگ با تله‌ی focus.
- **دسترس‌پذیری:** roving tabindex در ریل‌ها (۸۸ تب‌استاپ)، «رد شدن از ریل»، pause اسلایدر، reduced-motion، دکمه‌ی راهنما.
- **ظاهر:** آیکن SVG به‌جای تصویر، بنرهای گرادیانی با کنتراست محاسبه‌شده، هدر چسبان فشرده؛ **امنیت:** CSP و هدرها.

## اجرا

```bash
npm install            # lockfile را تولید می‌کند؛ حتماً commit کنید (CI بدون آن شکست می‌خورد)
npm run format         # یک‌بار؛ Prettier در محیط ساخت اجرا نشد و format:check گیت اجباری است
npm run dev            # http://localhost:3000
npm run validate       # format:check + lint + typecheck + coverage + build
npx playwright install chromium && npm run test:e2e
```

بدون Next/Vitest: `node tools/offline-verify/run.mjs` و `bash tools/offline-verify/coverage.sh`.

## تحویل

- `deliverables/` — گزارش نهایی (Word)، اسلاید دفاع (PowerPoint)، پرسش‌وپاسخ، خودسنجی.
- `docs/` — SRS، معماری، `docs/uml/` (۷ نمودار)، `docs/adr/` (۸ ADR)، گزارش‌های آزمون/کارایی/دسترس‌پذیری/امنیت.

## وضعیت راستی‌آزمایی (صادقانه)

**اجراشده (آفلاین):** ۵۷ تست واحد ✅ (پوشش خط ۹۸٫۹٪) · ۵۹ سناریوی E2E با ران‌ر واقعی Playwright ✅ (۱ skip) · ۶۵ بررسی مرورگر ✅ · typecheck ✅ · هر commit جدید بیلد و تست واحدش پاس ✅.
**اجرانشده:** `next build`، ESLint، **Prettier**، Vitest/RTL واقعی، axe، Lighthouse، `npm audit`، Gitleaks، Firefox/WebKit، اجرای واقعی CI. جزئیات: `docs/test-report.md`.

## محدودیت‌ها و مجوز

- بدون تصویر واقعی؛ تطابق پیکسلی با مرجع تأیید نشده؛ ≈ ۸۶ کارت بدون virtualization.
- `package-lock.json` تولید نشده؛ نسخه‌های وابستگی بدون نصب ارتقا یافتند؛ ESLint 8 پایان‌عمر است.
- کد: MIT (`LICENSE`)؛ فونت Vazirmatn: OFL 1.1؛ ر.ک. `NOTICE.md` و `docs/publication-checklist.md`.
- بخشی از کد/مستندات با کمک ابزار هوش مصنوعی ساخته شده است: `docs/ai-disclosure.md`.

## Git و مخزن

`docs/git-workflow.md` · `docs/github-setup.md` · `docs/gitlab-setup.md`

```bash
git remote add origin <GITHUB_REPOSITORY_URL>
git remote add gitlab <GITLAB_REPOSITORY_URL>
git clone technolife-homepage.git.bundle technolife-homepage   # بازیابی از bundle
```
