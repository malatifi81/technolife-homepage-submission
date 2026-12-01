import { normalizeFa } from './format';

export type GlyphKind =
  | 'phone'
  | 'laptop'
  | 'headphones'
  | 'watch'
  | 'charger'
  | 'tv'
  | 'tablet'
  | 'camera'
  | 'home'
  | 'tool'
  | 'game'
  | 'tag';

const RULES: [GlyphKind, RegExp][] = [
  ['headphones', /ایرپاد|هندزفری|هدفون|هدست|ایرباد|اسپیکر|airpods|buds/],
  ['watch', /ساعت|بند هوشمند|watch/],
  ['laptop', /لپ ?تاپ|کامپیوتر|مک ?بوک|macbook|مانیتور|کیبورد|ماوس/],
  ['tablet', /تبلت|ipad|tab /],
  ['tv', /تلویزیون|تی ?وی|\btv\b/],
  ['camera', /دوربین|camera/],
  ['game', /کنسول|گیم|بازی|پلی ?استیشن|ps5|ایکس ?باکس/],
  ['charger', /شارژر|پاوربانک|کابل|باتری|هاب|فلش|هارد|حافظه/],
  ['tool', /دریل|ابزار|پیچ ?گوشتی|متر |آچار/],
  ['phone', /گوشی|موبایل|آیفون|iphone|galaxy|سامسونگ|شیائومی|redmi|poco|پوکو|آنر|نوکیا|\bفون\b/],
  ['home', /سشوار|جارو|اتو|یخچال|ماشین|لوازم|آشپز|سرخ ?کن|قهوه|مایکروفر|اپیلاتور|ریش|کولر|پنکه|هواپز|خانه/],
];

/** نوع آیکن جایگزین تصویر، از روی نام کالا یا عنوان بنر */
export function glyphFor(text: string): GlyphKind {
  const t = normalizeFa(text);
  for (const [kind, re] of RULES) if (re.test(t)) return kind;
  return 'tag';
}
