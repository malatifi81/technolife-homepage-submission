# ADR 0001: Next.js Pages Router با TypeScript

**وضعیت:** پذیرفته‌شده

## زمینه

صفحه‌ی مرجع با Next.js (Pages Router، `getServerSideProps`) ساخته شده بود و پروژه باید ساختار آن را بازسازی کند.

## تصمیم

Next.js Pages Router، React و TypeScript strict؛ CSS Modules برای سبک‌دهی (بدون وابستگی اضافه).

## پیامدها

- هم‌خوان با منبع؛ SSR و هیدریشن واقعی؛ تایپ‌سیف. − نسخه‌ی Next/React باید با اولین `npm install` تأیید شود (در محیط ساخت نصب ممکن نبود).
