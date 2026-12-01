# فرهنگ داده

| موجودیت       | فیلد                              | نوع                            | شرح                                                                                  |
| ------------- | --------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------ |
| Product       | id, code, name                    | string                         | شناسه، کد کالا، نام                                                                  |
| Product       | price, salePrice                  | number (تومان)                 | قیمت اصلی و قیمت با تخفیف؛ `salePrice ≤ price`                                       |
| Product       | stock                             | integer ≥ 0                    | موجودی (ساختگی)؛ سقف خرید = min(stock, 10)                                           |
| Product       | deadline                          | number \| null                 | پایان تخفیف (epoch ms)                                                               |
| Product       | rollingHours                      | number?                        | مهلت غلتان دمو: ساعت‌های بعد از شروع روز UTC (۲۴ تا ۳۵)                              |
| Product       | permanent                         | boolean                        | تخفیف دائمی (هرگز منقضی نمی‌شود)                                                     |
| Product       | group, color, hue                 | string, string\|null, number   | گروه بازاریابی، رنگ، رنگ‌مایه‌ی جایگزین تصویر                                        |
| Banner        | id, title, href, hue              | string, string, string, number | `href` خالی یا دامنه‌ی رسمی                                                          |
| LandingModule | order, source, kind, variant      | number, string, enum, enum     | ترتیب و نوع منبع؛ `kind`: hero/circles/carousel/bannerRow/fullBanner/brands/articles |
| CartLine      | id, qty                           | string, integer 1..10          | تنها داده‌ی ذخیره‌شده‌ی سبد (قیمت از کاتالوگ خوانده می‌شود)                          |
| ContactGroup  | title, items[]                    | string, FooterLink[]           | تلفن/ایمیل؛ `href` با `tel:` یا `mailto:`                                            |
| FooterLink    | name, href                        | string, string                 | `href` https یا خالی                                                                 |
| Storage       | `technolife-homepage:cart:v2`     | JSON                           | `[{id,qty}]`                                                                         |
| Storage       | `technolife-homepage:wishlist:v1` | JSON                           | `[id]`                                                                               |
