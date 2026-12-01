# راه‌اندازی GitHub (دستی)

1. مخزن `technolife-homepage` بسازید؛ توضیح، topics، دید (visibility).
2. `git remote add origin <GITHUB_REPOSITORY_URL>` سپس `git push -u origin main --tags` (با اعتبارسنجی امن؛ توکن در URL نگذارید).
3. Ruleset برای `main`: PR الزامی، status checks (`quality`, `e2e`)، حل گفتگوها، ممنوعیت force-push و حذف، ترجیح squash.
4. فعال‌سازی Dependabot alerts، Secret scanning و Push protection (در صورت پشتیبانی پلن).
5. `CODEOWNERS` را با نام‌کاربری واقعی پر کنید؛ در صورت وجود بازبین دیگر، یک تأیید الزامی کنید (تأیید خود نویسنده بازبینی مستقل نیست).
6. اکشن‌ها فعلاً با تگ نسخه (`@v4`) ارجاع شده‌اند؛ برای تثبیت با SHA کامل، SHA را از صفحه رسمی هر اکشن بردارید (SHA جعل نشده است).
