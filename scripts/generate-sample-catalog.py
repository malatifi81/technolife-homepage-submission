#!/usr/bin/env python3
"""
تولید دادهٔ نمونهٔ آموزشی (`src/data/catalog.ts`).

داده‌ی این پروژه **ساختگی و قطعی (seeded)** است: نام، قیمت، موجودی و مهلت‌ها از هیچ فروشگاه واقعی کپی نشده‌اند.
فقط «ساختار» صفحه (ترتیب و نوع ماژول‌ها و تعداد آیتم‌ها) از تحلیل صفحه‌ی مرجع آمده است.
اجرا: python3 scripts/generate-sample-catalog.py [خروجی=src/data/catalog.ts]
"""
import json, random, sys

rng = random.Random(20261122)
OUT = sys.argv[1] if len(sys.argv) > 1 else 'src/data/catalog.ts'

# (id, order, source, kind, title, variant, banners, products, product-kinds)
SPEC = [
    ('m1', 1, 'SlideBanner', 'hero', None, None, 11, 0, []),
    ('m2', 2, 'CircleCategories', 'circles', None, None, 33, 0, []),
    ('m3', 3, 'SpecialEventCarousel', 'carousel', 'تکنو تایم', 'technoTime', 0, 10, ['phone', 'headphones', 'powerbank', 'laptop', 'home']),
    ('m4', 4, 'ProductTechnoOffBanner', 'carousel', 'تکنوآف', 'technoOff', 1, 10, ['phone', 'home', 'watch']),
    ('m5', 5, 'SingleTopCarousel', 'carousel', 'پرچمداران هوشمند', 'default', 0, 10, ['phone']),
    ('m8', 8, 'CenterTwinBanners', 'bannerRow', None, None, 1, 0, []),
    ('m9', 9, 'CircleCenterBanners', 'circles', None, None, 11, 0, []),
    ('m10', 10, 'FirstCenterCarousel', 'carousel', 'لپ‌تاپ‌ها', 'default', 0, 10, ['laptop']),
    ('m12', 12, 'CircleDownBanners', 'circles', None, None, 7, 0, []),
    ('m13', 13, 'SingleFullWidthBanner', 'fullBanner', None, None, 1, 0, []),
    ('m14', 14, 'FirstDownCarousel', 'carousel', 'لوازم خانگی', 'default', 0, 10, ['home']),
    ('m15', 15, 'SecondDownCarousel', 'carousel', 'لوازم جانبی منتخب', 'default', 0, 10, ['charger', 'powerbank', 'headphones']),
    ('m16', 16, 'DownFullWidthBanner', 'fullBanner', None, None, 1, 0, []),
    ('m17', 17, 'BrandBanners', 'brands', 'برندهای منتخب', None, 20, 0, []),
    ('m18', 18, 'ArticleBanners', 'articles', 'از وبلاگ', None, 11, 0, []),
    ('m20', 20, 'CenterTripletBanners', 'bannerRow', None, None, 3, 0, []),
    ('m21', 21, 'FirstTwinBanners', 'bannerRow', None, None, 2, 0, []),
    ('m22', 22, 'SecondTwinBanners', 'bannerRow', None, None, 2, 0, []),
    ('m23', 23, 'ThirdTwinBanners', 'bannerRow', None, None, 2, 0, []),
    ('m28', 28, 'SpecialCarousel', 'carousel', 'پیشنهادهای ویژه', 'default', 0, 8, ['headphones', 'watch']),
    ('m29', 29, 'SecondTripletBanners', 'bannerRow', None, None, 3, 0, []),
    ('m31', 31, 'AnotherCarousel1', 'carousel', 'ابزارآلات', 'default', 0, 10, ['tool']),
    ('m32', 32, 'upperLeftTwinBanners', 'bannerRow', None, None, 1, 0, []),
    ('m33', 33, 'ThirdDownCarousel', 'carousel', 'کامپیوتر و تجهیزات', 'default', 0, 8, ['monitor', 'laptop', 'tv']),
]

GREEK = ['آلفا', 'بتا', 'گاما', 'دلتا', 'سیگما', 'امگا', 'زتا', 'اتا', 'تتا', 'کاپا', 'لامبدا', 'میو']
KINDS = {
    'phone': ('گوشی موبایل', ['۱۲۸ گیگابایت', '۲۵۶ گیگابایت', '۵۱۲ گیگابایت'], (8e6, 90e6)),
    'laptop': ('لپ‌تاپ', ['۱۴ اینچ', '۱۵ اینچ', '۱۶ اینچ'], (25e6, 120e6)),
    'headphones': ('هندزفری بلوتوثی', ['مدل ایر', 'مدل پرو', 'مدل لایت'], (1e6, 15e6)),
    'watch': ('ساعت هوشمند', ['۴۱ میلی‌متر', '۴۴ میلی‌متر'], (2e6, 30e6)),
    'charger': ('شارژر دیواری', ['۳۰ وات', '۶۵ وات', '۱۰۰ وات'], (3e5, 4e6)),
    'powerbank': ('پاوربانک', ['۱۰۰۰۰ میلی‌آمپر', '۲۰۰۰۰ میلی‌آمپر'], (4e5, 5e6)),
    'home': ('سشوار', ['مدل کلاسیک', 'مدل حرفه‌ای'], (2e6, 60e6)),
    'tool': ('دریل شارژی', ['۱۲ ولت', '۱۸ ولت', '۲۴ ولت'], (1e6, 15e6)),
    'tv': ('تلویزیون', ['۴۳ اینچ', '۵۵ اینچ', '۶۵ اینچ'], (10e6, 80e6)),
    'monitor': ('مانیتور', ['۲۴ اینچ', '۲۷ اینچ', '۳۲ اینچ'], (6e6, 40e6)),
}
HOME_LABELS = ['سشوار', 'جارو شارژی', 'سرخ‌کن بدون روغن', 'قهوه‌ساز', 'اپیلاتور', 'کولر آبی']
COLORS = ['#1b1b1b', '#e5e7eb', '#1d4ed8', '#16a34a', '#d946ef', '#f59e0b', '#9ca3af']
PHRASES = ['پیشنهاد ویژه آخر هفته', 'ارسال سریع به سراسر کشور', 'ضمانت اصالت کالا', 'تخفیف‌های شگفت‌انگیز', 'خرید اقساطی ساده',
           'جدیدترین محصولات', 'پرفروش‌ترین‌های این ماه', 'هدیه ویژه خرید اول', 'مقایسه و انتخاب هوشمند', 'گارانتی معتبر', 'فروش ویژه فصل']
CIRCLE_LABELS = ['گوشی موبایل', 'لپ‌تاپ', 'هندزفری', 'ساعت هوشمند', 'پاوربانک', 'لوازم آشپزخانه', 'ابزار برقی',
                 'تلویزیون', 'کنسول بازی', 'دوربین', 'شارژر', 'لوازم خانگی']
BRANDS = ['آلفا', 'بتا', 'گاما', 'دلتا', 'سیگما', 'امگا', 'زتا', 'اتا', 'تتا', 'کاپا',
          'لامبدا', 'میو', 'نیو', 'ایکس', 'اُمیکرون', 'پای', 'رو', 'تاو', 'فی', 'کای']
ARTICLE_KINDS = ['گوشی موبایل', 'لپ‌تاپ', 'هندزفری', 'ساعت هوشمند', 'پاوربانک', 'لوازم خانگی', 'ابزار برقی', 'تلویزیون',
                 'مانیتور', 'شارژر', 'تبلت']

products = []
pid = 0
sold_out = set()
low_stock = set()


def pick_stock(i):
    return 0 if i in sold_out else (rng.randint(1, 3) if i in low_stock else rng.randint(4, 40))


# چند محصول ناموجود/کم‌موجود قطعی (برای نمایش و آزمون این حالت‌ها)
all_slots = sum(s[7] for s in SPEC)
sold_out = set(rng.sample(range(all_slots), 3))
low_stock = set(rng.sample([i for i in range(all_slots) if i not in sold_out], 6))

modules = []
slot = 0
for (mid, order, source, kind, title, variant, nb, npd, kinds) in SPEC:
    m = {'id': mid, 'order': order, 'source': source, 'kind': kind}
    if kind == 'carousel':
        m['title'] = title
        m['href'] = ''
        m['productIds'] = []
        m['variant'] = variant
        for j in range(npd):
            k = kinds[j % len(kinds)]
            label, variants, (lo, hi) = KINDS[k]
            if k == 'home':
                label = HOME_LABELS[(pid + j) % len(HOME_LABELS)]
            pid += 1
            price = int(round(rng.uniform(lo, hi) / 1000.0)) * 1000
            promo = rng.random() < 0.66
            sale = price
            deadline = None
            rolling = None
            if promo:
                pct = rng.randint(2, 22)
                sale = int(round(price * (1 - pct / 100.0) / 1000.0)) * 1000
                if variant == 'technoTime':
                    rolling = 24 + (j % 12)  # ساعت‌های بعد از شروع روز UTC؛ همیشه در آینده می‌ماند
                elif rng.random() > 0.05:
                    day = rng.randint(0, 330)
                    deadline = 1798761600000 + day * 86400000 + rng.randint(0, 23) * 3600000  # از 2027-01-01 UTC
            p = {
                'id': 'p%03d' % pid, 'code': 'SMP-%03d' % pid,
                'name': '%s نمونه %s %s (مدل %s%02d)' % (label, GREEK[pid % len(GREEK)], variants[pid % len(variants)], 'ABCDEFGH'[pid % 8], pid),
                'price': price, 'salePrice': sale, 'stock': pick_stock(slot),
                'group': 'نمونه', 'deadline': deadline, 'permanent': False,
                'color': rng.choice(COLORS) if rng.random() < 0.7 else None,
                'hue': rng.randint(0, 359),
            }
            if rolling is not None:
                p['rollingHours'] = rolling
            products.append(p)
            m['productIds'].append(p['id'])
            slot += 1
        if nb:
            m['banners'] = [{'id': 'b0', 'title': '', 'href': '', 'hue': rng.randint(0, 359)}]
    else:
        banners = []
        for i in range(nb):
            if kind == 'circles':
                t = CIRCLE_LABELS[i % len(CIRCLE_LABELS)]
            elif kind == 'brands':
                t = BRANDS[i]
            elif kind == 'articles':
                t = 'راهنمای انتخاب ' + ARTICLE_KINDS[i % len(ARTICLE_KINDS)]
            else:
                t = PHRASES[(order + i) % len(PHRASES)]
            banners.append({'id': 'b%d' % i, 'title': t, 'href': '', 'hue': rng.randint(0, 359)})
        m['banners'] = banners
        m['columns'] = nb
        m['title'] = title
    modules.append(m)

CATEGORIES = ['گوشی موبایل و تجهیزات', 'لپ تاپ و تجهیزات', 'تبلت و تجهیزات', 'هدفون و هندزفری', 'ساعت و بند هوشمند', 'لوازم خانگی',
              'خانه و آشپزخانه', 'طلا، نقره و ساعت', 'کامپیوتر و ماشین اداری', 'شبکه و ارتباطات', 'صوتی تصویری', 'گیمینگ',
              'زیبایی و سلامت', 'لوازم جانبی دیجیتال', 'ابزارآلات و تجهیزات', 'کالای برق', 'ورزش و سفر', 'فرهنگ و هنر',
              'سیم کارت', 'کالاهای استوک', 'کارت هدیه', 'خودرو و موتورسیکلت']
FOOTER = [
    ('دسترسی سریع', ['صفحه اصلی', 'دسته‌بندی‌ها', 'پیشنهادهای ویژه', 'جدیدترین‌ها', 'برندها', 'وبلاگ', 'مقایسه کالا', 'علاقه‌مندی‌ها', 'سبد خرید', 'جستجو']),
    ('پرفروش‌ترین محصولات', ['گوشی موبایل', 'لپ‌تاپ', 'هندزفری', 'ساعت هوشمند', 'پاوربانک', 'شارژر', 'تلویزیون', 'مانیتور', 'ابزار برقی', 'لوازم خانگی']),
    ('درباره پروژه', ['معرفی پروژه', 'اهداف آموزشی', 'معماری', 'نیازمندی‌ها', 'آزمون‌ها', 'محدودیت‌ها', 'مجوز']),
    ('پیش از خرید', ['راهنمای خرید', 'روش‌های پرداخت', 'هزینه ارسال', 'ضمانت اصالت', 'سوالات متداول', 'تماس با ما']),
    ('پس از خرید', ['رهگیری سفارش', 'مرجوعی کالا', 'گارانتی', 'پشتیبانی', 'ثبت شکایت']),
    ('قوانین و مقررات', ['شرایط استفاده', 'حریم خصوصی', 'قوانین مرجوعی', 'اعلان آموزشی']),
]
footerGroups = [{'title': t, 'links': [{'name': n, 'href': ''} for n in names]} for t, names in FOOTER]
footerSocial = [{'name': n, 'href': 'https://example.com/' + s} for n, s in [('اینستاگرام (نمونه)', 'instagram'), ('تلگرام (نمونه)', 'telegram'), ('آپارات (نمونه)', 'aparat'), ('یوتیوب (نمونه)', 'youtube')]]
footerContact = [
    {'title': 'تلفن', 'items': [{'name': '021-12345678', 'href': 'tel:02112345678'}, {'name': '021-23456789', 'href': 'tel:02123456789'}, {'name': '021-34567890', 'href': 'tel:02134567890'}]},
    {'title': 'ایمیل', 'items': [{'name': 'example@example.test', 'href': 'mailto:example@example.test'}]},
]
footerLogos = [{'name': 'سرویس نمونه %d' % i, 'href': 'https://example.com/service-%d' % i} for i in (1, 2, 3)]
categories = [{'title': c, 'href': ''} for c in CATEGORIES]

d = lambda x: json.dumps(x, ensure_ascii=False, indent=1)
out = "// داده‌ی نمونه‌ی ساختگی و قطعی؛ تولیدشده با scripts/generate-sample-catalog.py — ویرایش دستی نکنید.\n"
out += "import type { Product, LandingModule, FooterGroup, FooterLink, ContactGroup, NavCategory } from '@/types';\n"
out += "export const products: Product[] = %s;\n" % d(products)
out += "export const modules: LandingModule[] = %s;\n" % d(modules)
out += "export const footerGroups: FooterGroup[] = %s;\n" % d(footerGroups)
out += "export const footerSocial: FooterLink[] = %s;\n" % d(footerSocial)
out += "export const footerContact: ContactGroup[] = %s;\n" % d(footerContact)
out += "export const footerLogos: FooterLink[] = %s;\n" % d(footerLogos)
out += "export const categories: NavCategory[] = %s;\n" % d(categories)
open(OUT, 'w', encoding='utf-8').write(out)
print('products', len(products), '| promos', sum(p['salePrice'] < p['price'] for p in products), '| rolling', sum('rollingHours' in p for p in products),
      '| sold out', sum(p['stock'] == 0 for p in products), '| low stock', sum(0 < p['stock'] <= 3 for p in products), '| modules', len(modules))
