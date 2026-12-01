/** محصول (نگاشت‌شده از فیلدهای snapshot منبع به نام‌های تمیز) */
export interface Product {
  id: string;
  code: string;
  name: string;
  /** قیمت اصلی (تومان) */
  price: number;
  /** قیمت با تخفیف تا پایان مهلت (تومان) */
  salePrice: number;
  stock: number;
  group: string;
  /** پایان تخفیف، میلی‌ثانیه‌ی epoch؛ null = بدون مهلت */
  deadline: number | null;
  /** مهلت غلتان برای دمو: ساعت‌های بعد از شروع روز UTC (۲۴ تا ۳۵ → همیشه در آینده) */
  rollingHours?: number;
  permanent: boolean;
  color: string | null;
  hue: number;
}

export interface Banner {
  id: string;
  title: string;
  href: string;
  hue: number;
}

export type ModuleKind = 'hero' | 'circles' | 'carousel' | 'bannerRow' | 'fullBanner' | 'brands' | 'articles';

export interface LandingModule {
  id: string;
  order: number;
  source: string;
  kind: ModuleKind;
  title?: string | null;
  href?: string;
  productIds?: string[];
  variant?: 'default' | 'technoTime' | 'technoOff';
  banners?: Banner[];
  columns?: number;
}

export interface FooterLink {
  name: string;
  href: string;
}
export interface FooterGroup {
  title: string;
  links: FooterLink[];
}
export interface ContactGroup {
  title: string;
  items: FooterLink[];
}
export interface NavCategory {
  title: string;
  href: string;
}

/** خط سبد خرید: فقط شناسه و تعداد ذخیره می‌شود؛ قیمت و موجودی همیشه از کاتالوگ خوانده می‌شود */
export interface CartLine {
  id: string;
  qty: number;
}
