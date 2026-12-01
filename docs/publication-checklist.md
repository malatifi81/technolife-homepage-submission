# چک‌لیست انتشار

## انجام‌شده

- [x] داده‌ی تجاری حذف و با نمونه‌ی ساختگی جایگزین شد؛ تست نبود نام برندهای واقعی (`catalog.test.ts`).
- [x] `LICENSE` (MIT)، `NOTICE.md`، `SECURITY.md`، `CONTRIBUTING.md`، قالب‌های Issue/PR/MR، Dependabot.
- [x] بدون راز/توکن (جست‌وجوی الگو)، بدون `.env` واقعی، `.gitignore` درست.
- [x] نام قبلی پروژه از کل پروژه و تاریخچه‌ی Git حذف شد.
- [x] اعلان آموزشی/غیررسمی در UI، README و فوتر.

## پیش از انتشار (کار شما)

1. `npm install` → `package-lock.json` را commit کنید.
2. `npm run format` → commit؛ `npm run validate` و `npm run test:e2e` (با axe).
3. `npm audit` و (در GitHub/GitLab) Secret scanning/Gitleaks.
4. ایجاد مخزن، `git remote add …` و push؛ تنظیم Branch protection مطابق `github-setup.md`/`gitlab-setup.md`.
5. مجوز را تأیید کنید (MIT پیش‌فرض است) و در صورت تمایل نام نمایشی را تغییر دهید.
6. `CODEOWNERS` را با نام‌کاربری واقعی پر کنید.
7. هرگز ZIP تحویلی را با داده یا نشانی خصوصی خود تغییر ندهید بدون اجرای دوباره‌ی آزمون‌ها.
