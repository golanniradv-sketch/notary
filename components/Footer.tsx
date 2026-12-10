import Link from 'next/link';
import { CITIES, cityPath } from '@/content/cities';
import { Logo } from '@/components/Logo';
import { CallButton, PhoneLink, WhatsAppButton } from '@/components/ContactActions';
import { getFooterColumns, LEGAL_LINKS } from '@/lib/navigation';
import { TARIFF_SOURCE, TARIFF_YEAR } from '@/content/pricing';
import { SITE_CONFIG, filled, mailtoUrl } from '@/lib/siteConfig';
import styles from './Footer.module.css';

export function Footer() {
  const columns = getFooterColumns();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Logo variant="light" />
            <p className={styles.brandText}>{SITE_CONFIG.description}</p>
            <p className={styles.brandNote}>
              {filled(SITE_CONFIG.notary.licenseNumber)
                ? `נוטריון מוסמך, רישיון מס׳ ${SITE_CONFIG.notary.licenseNumber}`
                : 'נוטריון מוסמך מטעם משרד המשפטים'}
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} className={styles.col} aria-label={col.title}>
              <h2 className={styles.colTitle}>{col.title}</h2>
              <ul className={styles.colList}>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.col}>
            <h2 className={styles.colTitle}>יצירת קשר</h2>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.contactKey}>טלפון ווואטסאפ</span>
                <PhoneLink className={styles.contactValue} source="footer" />
              </li>
              <li>
                <span className={styles.contactKey}>שעות פעילות</span>
                <span className={styles.contactValue}>{SITE_CONFIG.hours}</span>
              </li>
              <li>
                <span className={styles.contactKey}>אזור שירות</span>
                <Link href="/areas/" className={styles.contactValue}>{SITE_CONFIG.serviceArea}</Link>
              </li>
              <li>
                <span className={styles.contactKey}>אימייל</span>
                {SITE_CONFIG.email ? (
                  <a href={mailtoUrl() ?? undefined} className={styles.contactValue} dir="ltr">
                    {SITE_CONFIG.email}
                  </a>
                ) : (
                  <span className={styles.soon}>בקרוב</span>
                )}
              </li>
            </ul>
            <div className={styles.footerActions}>
              <CallButton size="sm" tone="accent" block source="footer" />
              <WhatsAppButton size="sm" tone="ghostLight" block source="footer" />
            </div>
          </div>
        </div>

        <nav className={styles.areas} aria-label="אזורי שירות">
          <h2 className={styles.colTitle}>
            <Link href="/areas/">איפה אפשר לקבל שירות</Link>
          </h2>
          <ul className={styles.areasList}>
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link href={cityPath(c)}>נוטריון {c.inCity}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className={styles.sources} aria-labelledby="footer-sources">
          <h2 id="footer-sources" className={styles.colTitle}>מקורות ומידע רשמי</h2>
          <ul className={styles.sourceList}>
            <li>
              <a href={TARIFF_SOURCE.url} target="_blank" rel="noopener noreferrer">
                {TARIFF_SOURCE.label}
                <span className="visually-hidden"> (נפתח בחלון חדש)</span>
              </a>
            </li>
          </ul>
        </section>

        <p className={styles.disclaimer}>
          המידע באתר הוא מידע כללי ואינו מהווה תחליף לייעוץ משפטי פרטני. שכר הנוטריון קבוע
          בתקנות הנוטריונים (שכר שירותים) ומוצג באתר לפי התעריף לשנת {TARIFF_YEAR}.
        </p>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {year} {SITE_CONFIG.siteName}. כל הזכויות שמורות.
          </p>
          <ul className={styles.legal}>
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
