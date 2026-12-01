# ADR 0007: راستی‌آزمایی آفلاین

**وضعیت:** پذیرفته‌شده

## زمینه

محیط ساخت شبکه نداشت؛ Next/Vitest/ESLint/Prettier/axe نصب نبودند.

## تصمیم

`tools/offline-verify`: esbuild + React + SSR + hydrate با StrictMode، اجرای تست‌های واحد با شیم، پوشش با Node test coverage، و اجرای اسپک Playwright واقعی روی سایت ساخته‌شده.

## پیامدها

- شواهد رفتاری واقعی. − جای `next build`، ESLint، Prettier و axe را نمی‌گیرد؛ این‌ها در `test-report.md` «اجرانشده» ثبت شده‌اند.
