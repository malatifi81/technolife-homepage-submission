import { useState } from 'react';
import Drawer from './Drawer';
import styles from './Help.module.css';

const SHORTCUTS: [string, string][] = [
  ['Tab / Shift+Tab', 'جابه‌جایی بین کنترل‌ها؛ هر ریل فقط یک توقف دارد'],
  ['← → (داخل ریل)', 'رفتن به کارت بعدی/قبلی؛ Home و End برای ابتدا و انتها'],
  ['↑ ↓ (در جستجو)', 'پیمایش نتایج؛ Enter برای افزودن به سبد؛ Esc برای بستن'],
  ['Esc', 'بستن پنل‌ها، منوی دسته‌بندی و نتایج جستجو'],
  ['رد شدن از …', 'اولین دکمه‌ی هر ریل برای پریدن از آن'],
];

/** دکمه‌ی شناور راهنما (جایگزین کارکردی دکمه‌ی گفت‌وگوی مرجع؛ پشتیبان واقعی ندارد) */
export default function Help() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={styles.fab} aria-label="راهنمای نمونه آموزشی" onClick={() => setOpen(true)}>
        <span aria-hidden="true">؟</span>
      </button>
      {open && (
        <Drawer title="راهنمای نمونه آموزشی" onClose={() => setOpen(false)}>
          <p className={styles.p}>
            این صفحه بازسازی آموزشی و غیررسمی ساختار یک فروشگاه اینترنتی است. همه‌ی نام‌ها، قیمت‌ها و اطلاعات تماس
            ساختگی‌اند و پرداخت یا ورود واقعی وجود ندارد.
          </p>
          <h3 className={styles.h}>میانبرهای صفحه‌کلید</h3>
          <dl className={styles.dl}>
            {SHORTCUTS.map(([k, v]) => (
              <div key={k}>
                <dt>
                  <bdi dir="ltr">{k}</bdi>
                </dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Drawer>
      )}
    </>
  );
}
