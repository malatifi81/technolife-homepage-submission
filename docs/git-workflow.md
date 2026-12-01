# گردش کار Git

trunk-based سبک: شاخه کوتاه‌عمر → کامیت Conventional → اجرای `npm run validate` → ادغام در `main` (با `--no-ff`) → حذف شاخه.
بدون remote، ادغام محلی انجام می‌شود و **PR/MR واقعی نیست**. هرگز force-push روی `main`، هرگز توکن در URL.
هویت کامیت‌ها: «Technolife Homepage Automation <automation@local.invalid>» — هویت خودکار و آشکار، نه هویت شخصی. با `git rebase`/`filter-repo` یا `--author` پیش از انتشار قابل جایگزینی است.
برچسب‌ها: type: feature/bug/documentation/test/security؛ priority: critical/high/normal/low؛ status: todo/in-progress/review/done.

## یادداشت bisect

در نسخه‌ی ۲٫۰٫۰ دو commit میانی (`2f3b0a5`، `0e8afd7`) به‌خاطر حذف زودهنگام `data/homepage.ts` بیلد نمی‌شدند. تاریخچه‌ی ۲٫۰٫۰ تحویل شده تغییر نداده شد؛ هنگام `git bisect` از `git bisect skip` استفاده کنید. همه‌ی commitهای بعد از `v2.0.0` یکی‌یکی روی worktree بیلد و تست شدند (ر.ک. `test-report.md`).

تاریخچه برای تغییر نام پروژه بازنویسی شد؛ هش‌ها نسبت به بسته‌های قبلی تغییر کرده‌اند (مخزن هرگز روی remote منتشر نشده بود). هش‌های بالا مربوط به همین تاریخچه‌اند.
