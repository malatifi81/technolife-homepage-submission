# طرح آزمون

سطوح: واحد (Vitest)، مؤلفه (RTL + jsdom)، E2E (Playwright در دسکتاپ/تبلت/موبایل)، دسترس‌پذیری (axe)، مرورگر: Chromium (Firefox/WebKit اضافه نشده).
دستورها: `npm test`، `npm run test:coverage`، `npm run test:e2e`.
شکاف‌ها: تست منوی موبایل، رگرسیون بصری (نیازمند اسکرین‌شات مرجع و اجرای مرورگر).

نسخه‌ی ۲٫۰: ۵ فایل unit، ۱ فایل RTL، ۲ اسپک Playwright (flows + axe)، ابزار `tools/offline-verify` برای اجرای آفلاین. شکاف: Firefox/WebKit، رگرسیون بصری خودکار، INP.
