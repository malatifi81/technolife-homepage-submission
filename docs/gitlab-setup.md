# راه‌اندازی GitLab (دستی)

1. پروژه بسازید؛ `git remote add gitlab <GITLAB_REPOSITORY_URL>` و push.
2. Settings → Repository → Protected branches: `main` (Maintainers merge، بدون force push).
3. Merge requests: «Pipelines must succeed»، «All threads resolved»، squash (ترجیحی)، merge method.
4. CI/CD variables فقط در صورت نیاز واقعی؛ متغیرهای حساس را Masked/Protected کنید.
5. job های Playwright به تصویر `mcr.microsoft.com/playwright:v1.63.0-noble` وابسته‌اند؛ نسخه باید با `@playwright/test` یکی بماند.
6. قابلیت‌های SAST/Dependency scanning ممکن است به پلن بستگی داشته باشند و فعال نشده‌اند.
