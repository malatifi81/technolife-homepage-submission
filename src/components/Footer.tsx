import styles from './Footer.module.css';
import SmartLink from './SmartLink';
import { footerContact, footerGroups, footerLogos, footerSocial } from '@/data';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.cols}>
          {footerGroups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.name + l.href}>
                    <SmartLink href={l.href}>{l.name}</SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <hr />
        <div className={styles.cols}>
          <section aria-labelledby="footer-contact">
            <h2 id="footer-contact">ارتباط با ما</h2>
            {footerContact.map((c) => (
              <p key={c.title} className={styles.contact}>
                <span>{c.title}:</span>
                {c.items.map((i) => (
                  <SmartLink key={i.href} href={i.href}>
                    <bdi dir="ltr">{i.name}</bdi>
                  </SmartLink>
                ))}
              </p>
            ))}
          </section>
          <section aria-labelledby="footer-social">
            <h2 id="footer-social">شبکه‌های اجتماعی</h2>
            <ul>
              {footerSocial.map((s) => (
                <li key={s.href}>
                  <SmartLink href={s.href}>{s.name}</SmartLink>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="footer-logos">
            <h2 id="footer-logos">سرویس‌های مرتبط</h2>
            <ul className={styles.logos}>
              {footerLogos.map((l) => (
                <li key={l.href}>
                  <SmartLink href={l.href} className={styles.logo}>
                    {l.name}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <hr />
        <p className={styles.legal}>
          پروژه آموزشی «Technolife Homepage» — بازسازی غیررسمی برای درس مهندسی نرم‌افزار و بدون ارتباط با فروشگاه رسمی.
          لینک‌ها و اطلاعات تماس به وب‌سایت و سرویس‌های رسمی ارجاع می‌دهند. تمام برندها، نشان‌ها و تصاویر متعلق به
          صاحبان آن‌هاست.
        </p>
        <button type="button" className={styles.top} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          بازگشت به بالا ↑
        </button>
      </div>
    </footer>
  );
}
