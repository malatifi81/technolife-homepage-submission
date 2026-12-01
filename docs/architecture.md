# معماری (فرانت‌اند خالص — بدون بک‌اند)

Next.js Pages Router؛ صفحه با `ModuleRenderer` از روی `modules` (داده‌ی نمونه‌ی ساختگی و قطعی) ساخته می‌شود. وضعیت: `ClockContext` (ساعت واقعی؛ مقدار اولیه از `serverNow` سرور)، `CartContext` (فقط `{id,qty}`)، `WishlistContext`؛ ذخیره‌سازی با `usePersistence` که تا hydrate نشدن چیزی نمی‌نویسد (ایمن در StrictMode). منطق خالص در `utils` و `cartReducer`.

## نمودار مؤلفه‌ها

```mermaid
flowchart TD
  index[pages/index] --> Header & Hero & Product[Product.tsx] & Sections & Footer
  _app[_app] --> CartProvider
  Header --> Search & CartDrawer
  Search --> searchUtil[utils/search]
  Product --> format[utils/format]
  CartProvider --> reducer[cartReducer] --> LS[(localStorage)]
  index --> data[data/homepage]
```

## توالی: افزودن به سبد

```mermaid
sequenceDiagram
  actor U as کاربر
  participant C as ProductCard
  participant X as CartContext
  participant R as cartReducer
  participant S as localStorage
  U->>C: کلیک «افزودن»
  C->>X: add(id)
  X->>R: dispatch ADD
  R-->>X: state جدید (سقف موجودی)
  X->>S: ذخیره
  X-->>C: rerender
```

## فعالیت: جستجو

```mermaid
flowchart TD
  A[ورود عبارت] --> B{خالی؟}
  B -- بله --> Z[بستن پنل]
  B -- خیر --> C[نرمال‌سازی] --> D{نتیجه؟}
  D -- بله --> E[نمایش گزینه‌ها] --> F[Enter/افزودن]
  D -- خیر --> G[پیام بدون نتیجه]
```

## استقرار

```mermaid
flowchart LR
  Dev[توسعه‌دهنده] -->|git push| Repo[(GitHub/GitLab)] --> CI[CI] --> Art[Artifact: ZIP]
```

استقرار عمومی انجام نشده است.

## مدل داده (UML class diagram، Mermaid)

```mermaid
classDiagram
  class Product { +string id +string code +string name +number price +number salePrice +number stock +number|null deadline +boolean permanent }
  class LandingModule { +string id +number order +string source +ModuleKind kind +string variant }
  class Banner { +string id +string title +string href +number hue }
  class CartLine { +string id +number qty }
  class FooterGroup { +string title }
  class FooterLink { +string name +string href }
  LandingModule "1" o-- "*" Banner
  LandingModule "1" o-- "*" Product : productIds
  CartLine --> Product : id
  FooterGroup "1" o-- "*" FooterLink
```

## جریان زمان (SSR → hydrate)

```mermaid
sequenceDiagram
  participant S as getServerSideProps
  participant A as _app / ClockProvider
  participant C as ProductCard
  S->>A: serverNow
  A->>C: now = serverNow (رندر اول سرور و کلاینت یکسان)
  Note over A: پس از mount: ساعت کلاینت هر ۳۰ثانیه
  A->>C: now جدید → تخفیف منقضی حذف می‌شود
```

نکته: دیاگرام‌ها با Mermaid نوشته شده‌اند؛ use-case و activity با نمادگذاری flowchart هستند، نه UML کامل.
