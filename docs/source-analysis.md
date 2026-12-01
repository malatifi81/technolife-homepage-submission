# تحلیل منبع (Source Analysis) — Technolife Homepage

> **v4:** دادهٔ تجاریِ تحلیل‌شده در مخزن نیست. جدول زیر ساختار مرجع را ثبت می‌کند؛ `src/data/catalog.ts` فقط همان ساختار را با دادهٔ ساختگی بازتولید می‌کند. آمار مهلت‌ها مربوط به تحلیل مرجع است، نه دادهٔ فعلی.

**منبع:** فایل ذخیره‌شده‌ی `view-source` از صفحه اصلی (۲٫۳ MB). این فایل **مخزن کد اصلی نیست**؛ خروجی رندرشده و داده‌های `__NEXT_DATA__` است. فایل خام در مخزن قرار ندارد (شناسه‌های داخلی/ردیابی)؛ فقط داده‌ی لازم با اسکریپت استخراج و در `src/data/catalog.ts` ذخیره شده است. CSS، انیمیشن و حالت‌های تعاملی منبع قابل استخراج نیست و ادعایی درباره‌شان نمی‌شود؛ اسکرین‌شات‌های کاربر تنها مرجع بصری‌اند.

## شواهد فنی

- `lang="fa"`، `dir="rtl"`، UTF-8، Next.js Pages Router (`page: "/"`)، `theme-color: #223266`.
- viewport منبع `user-scalable=no` دارد؛ **تکرار نشده** (WCAG 1.4.4).
- `dehydratedState.queries`: ناوبری (۲۲ دسته)، بنر بالا، بنر جستجو، `get_landing_page` (۳۴ ماژول)، فوتر (۶ گروه لینک + ۴ شبکه‌ی اجتماعی + تماس + ۳ لوگو؛ همه در v3 رندر می‌شوند).
- ۷۹ محصول یکتا؛ فیلدها: `_id, code, name, normal_price, discounted_price, discount, available, deadline, marketing_group, colors, discount_info…`.

## نگاشت فیلدهای محصول

`normal_price→price`، `discounted_price→salePrice`، `available→stock`، `deadline→deadline` (ms)، `marketing_group→group`، `colors[0]→color`، `discount_info.is_permanent→permanent`، `code→code`. تصویر محصول استفاده نشده (حقوق، `asset-rights.md`) و با جایگزین CSS نمایش داده می‌شود.

## جدول ردیابی منبع → کامپوننت (به ترتیب `order` منبع)

| order | نوع در منبع              | عنوان                 | کامپوننت                    | داده     | منبع داده                      | رفتار ریسپانسیو | وضعیت | تست                            |
| ----- | ------------------------ | --------------------- | --------------------------- | -------- | ------------------------------ | --------------- | ----- | ------------------------------ |
| 1     | `SlideBanner`            | —                     | HeroSlider                  | 11 بنر   | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 2     | `CircleCategories`       | —                     | Circles (Rail)              | 33 بنر   | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 3     | `SpecialEventCarousel`   | تکنو تایم             | ProductCarousel (تایمر)     | 10 محصول | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 4     | `ProductTechnoOffBanner` | تکنوآف                | ProductCarousel (بنر + ریل) | 10 محصول | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 5     | `SingleTopCarousel`      | پرچمداران هوشمند      | ProductCarousel             | 10 محصول | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 8     | `CenterTwinBanners`      | —                     | BannerRow                   | 1 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 9     | `CircleCenterBanners`    | —                     | Circles (Rail)              | 11 بنر   | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 10    | `FirstCenterCarousel`    | لپ‌تاپ‌ها در تکنولایف | ProductCarousel             | 10 محصول | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 12    | `CircleDownBanners`      | —                     | Circles (Rail)              | 7 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 13    | `SingleFullWidthBanner`  | —                     | BannerRow (۱ ستون)          | 1 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 14    | `FirstDownCarousel`      | لوازم خانگی تکنولایف  | ProductCarousel             | 10 محصول | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 15    | `SecondDownCarousel`     | لوازم جانبی منتخب     | ProductCarousel             | 10 محصول | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 16    | `DownFullWidthBanner`    | —                     | BannerRow (۱ ستون)          | 1 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 17    | `BrandBanners`           | برندهای منتخب         | Brands                      | 20 بنر   | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 18    | `ArticleBanners`         | از وبلاگ تکنولایف     | Articles (Rail)             | 11 بنر   | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 20    | `CenterTripletBanners`   | —                     | BannerRow                   | 3 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 21    | `FirstTwinBanners`       | —                     | BannerRow                   | 2 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 22    | `SecondTwinBanners`      | —                     | BannerRow                   | 2 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 23    | `ThirdTwinBanners`       | —                     | BannerRow                   | 2 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 28    | `SpecialCarousel`        | پیشنهادهای ویژه       | ProductCarousel             | 8 محصول  | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 29    | `SecondTripletBanners`   | —                     | BannerRow                   | 3 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 31    | `AnotherCarousel1`       | ابزارآلات             | ProductCarousel             | 10 محصول | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 32    | `upperLeftTwinBanners`   | —                     | BannerRow                   | 1 بنر    | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |
| 33    | `ThirdDownCarousel`      | کامپیوتر و تجهیزات    | ProductCarousel             | 8 محصول  | `catalog.ts` ← `__NEXT_DATA__` | ریسپانسیو CSS   | ✅    | `catalog.test.ts`، e2e «loads» |

## ماژول‌هایی که عمداً رندر نمی‌شوند

- **نسخه‌های Mobile (`*Mobile`) و App (`SlideBannerApp`)**: جایگزین نسخه‌ی دسکتاپ‌اند؛ رندر جدا باعث محتوای تکراری می‌شود (`catalog.test.ts` این را تضمین می‌کند). ریسپانسیو با CSS انجام می‌شود.
- **`SingleTopCarousel2/3` و `SecondCenterCarousel`**: در منبع بدون محصول‌اند.

## عنوان‌های استنباطی (غیرمنبع)

منبع برای این ماژول‌ها عنوان نمایشی ندارد؛ برچسب دسترس‌پذیری از خود پروژه است: `CircleCategories`→«دسته‌بندی‌های پرطرفدار»، `CircleCenterBanners`→«انتخاب موبایل بر اساس ویژگی»، `CircleDownBanners`→«انتخاب گوشی بر اساس قیمت»، `SpecialCarousel`→«پیشنهادهای ویژه»، `ProductTechnoOffBanner`→«تکنوآف» (از نام نوع).

## محدودیت‌ها و تفاوت‌ها

1. **زمان داده:** ۴۹ از ۷۹ محصول `deadline` دارند و ۲ تخفیف بدون مهلت‌اند. مهلت‌ها از ۲۰۲۶-۱۱-۱۸ تا ۲۰۲۷-۰۳-۲۰ پراکنده‌اند (۸ مورد در ۱۸ آبان‌ماه، ۱۵ مورد ۲۱ نوامبر، ۱۱ مورد ۲۲ نوامبر، بقیه آذر و بعد). در ۲۰۲۶-۱۱-۲۲T۰۳:۳۰Z تعداد ۲۴ مهلت منقضی و ۲۵ مهلت معتبر است. برنامه از **ساعت واقعی** استفاده می‌کند؛ `getServerSideProps` زمان سرور را به صفحه می‌دهد تا HTML اولیه و hydrate یکسان باشند. `NEXT_PUBLIC_CLOCK_START` (ISO) فقط برای دمو و تست قطعی است. (در نسخه‌ی ۲٫۰٫۰ ادعای «همه‌ی مهلت‌ها گذشته‌اند» و ساعت «snapshot» با زمان ثبتِ بی‌منبع نادرست بود و حذف شد.)
2. **تصاویر:** بنر/محصول/مقاله تصویر ندارند؛ گرادیان و آیکن SVG (`Glyph`) جایگزین‌اند. در v3 «حروف اختصاری» بی‌معنی حذف شد. تطابق بصری پیکسلی با مرجع **تأیید نشده**.
3. **لینک‌ها:** فقط به دامنه‌ی رسمی ارجاع می‌دهند (`target=_blank rel="noopener noreferrer"`)؛ لینک بیرونی/نامعتبر منبع حذف می‌شود.
4. **عنوان‌های CMS** (مثل «بنرهای دوقلو بالا0») حذف و با «پیشنهاد ویژه» جایگزین می‌شوند.
5. **بخش‌های اسکرین‌شات‌هایی که داده‌ی لندینگ ندارند:** نوار پیشنهاد جستجو و «برترین‌های موبایل» با برندها در `get_landing_page` پیدا نشد و بازسازی نشده است.
6. **تکرار محصول:** برخی محصولات در چند ماژول‌اند؛ ۷۹ یکتا از ۸۶ ورودی.

## وضعیت اسکرین‌شات‌های کاربر در v3

پیاده شد: فوتر کامل (تماس، شبکه‌ها، سرویس‌های مرتبط)، ساختار هدر/ناوبری. **پیاده نشد:** دکمه‌ی شناور گفت‌وگو، نشان‌های اعتماد (اینماد و …) و بنر پیشنهاد جستجو (تصویر/دارایی ندارند)، دکمه‌های دانلود اپ.
