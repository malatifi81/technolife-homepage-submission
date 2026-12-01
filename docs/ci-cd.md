# CI/CD

هر دو پلتفرم گیت‌های معادل دارند: format → lint → typecheck → unit/component + coverage → e2e → audit/secrets → build → package.
دستورها همان اسکریپت‌های `package.json` هستند. `package-lock.json` الزامی است و نبودش CI را **عمداً** شکست می‌دهد (به‌جای `npm install` پنهان). **lockfile تولید نشده** (محیط ساخت بدون شبکه): یک‌بار `npm install` و commit. `format:check` اجباری است؛ چون Prettier در محیط ساخت اجرا نشد، یک‌بار `npm run format` را اجرا و commit کنید.
استقرار وجود ندارد؛ build موفق ≠ deploy. نشان وضعیت (badge) تا ایجاد مخزن واقعی اضافه نشده است.
