# ADR 0008: گیت‌های CI سخت‌گیر

**وضعیت:** پذیرفته‌شده

## زمینه

نسخه‌ی قبل `npm install` را در صورت نبودن lockfile پنهان می‌کرد و گیت Prettier را برداشته بود.

## تصمیم

lockfile و `format:check` الزامی‌اند؛ Gitleaks با کانتینر رسمی؛ نسخه‌ها به Next 15/React 19/Vitest 3/Playwright 1.63 ارتقا یافتند.

## پیامدها

- شکست زودهنگام و صریح. − تا اجرای یک‌باره‌ی `npm install` و `npm run format` CI قرمز می‌ماند (انتظار می‌رود).
