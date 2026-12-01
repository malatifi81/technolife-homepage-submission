# گزارش امنیت

- **کنترل‌ها:** CSP، `X-Content-Type-Options`، `X-Frame-Options: DENY`، `Referrer-Policy`، `Permissions-Policy`، `X-Robots-Tag: noindex` (در `next.config.js`؛ با `next start` تست نشد). `script-src` ناچار `'unsafe-inline'` دارد (هیدریشن Next؛ nonce به middleware نیاز دارد).
- **داده‌ی ذخیره‌شده:** فقط `{id, qty}`؛ هر خوانش اعتبارسنجی می‌شود (۱۱ حالت دست‌کاری در unit test و e2e).
- **لینک‌ها:** فقط دامنه‌ی رسمی، `noopener noreferrer`.
- **راز:** جست‌وجوی الگوی ساده‌ی توکن/کلید: بدون یافته. **Gitleaks اجرا نشد.**
- **`npm audit` اجرا نشد.** وابستگی‌ها قدیمی‌اند (Next 14، ESLint 8، Playwright 1.63 در manifest) و ارتقا بدون رجیستری ممکن نبود؛ Dependabot فعال است.
- **زنجیره‌ی تأمین:** lockfile تولید نشده و CI عمداً بدون آن شکست می‌خورد (نه `npm install` پنهان)؛ Gitleaks با کانتینر رسمی اجرا می‌شود (نه curl بدون چک‌سام)؛ اکشن‌ها با تگ ارجاع شده‌اند (نه SHA).
