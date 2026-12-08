import Link from 'next/link';
import { COPY_ROWS, FEES, PRICE_ROWS, TARIFF_SOURCE, TARIFF_YEAR, VAT_RATE, withVat } from '@/content/pricing';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { ButtonLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs, articleStyles as a } from '@/components/article/parts';
import styles from './Pages.module.css';

const ils = (n: number) =>
  n.toLocaleString('he-IL', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

export function PricingPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'מחירון', href: '/pricing/' },
  ];
  const example = FEES.signatureFirst + FEES.outsideFirstHour;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: `מחירון נוטריון ${TARIFF_YEAR}`, description: 'מחירון נוטריון לפי התעריף הקבוע בתקנות.', path: '/pricing/' }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        eyebrow={`מחירון ${TARIFF_YEAR}`}
        title={`מחירון נוטריון ${TARIFF_YEAR} – מחיר שקוף, לפי החוק`}
        lead="אצלנו אין הפתעות. המחיר שתשלמו הוא המחיר שקבע משרד המשפטים לכל הנוטריונים בארץ. לפני ההגעה תקבלו פירוט מלא: שכר השירות, שכר היציאה מהמשרד, הוצאות הנסיעה ומע&quot;מ."
      />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <div className={styles.split}>
          <div>
            <div className={styles.prose} style={{ marginBlockEnd: 'var(--s-6)' }}>
              <p>
                שכר הנוטריון בישראל קבוע בתקנות הנוטריונים (שכר שירותים), ונוטריון אינו רשאי לגבות
                פחות או יותר מהתעריף. התעריפים להלן הם לשנת {TARIFF_YEAR}, לפי ההודעה שפורסמה בקובץ
                התקנות ב-29.12.2025, ומוצגים לפני מע&quot;מ ועם מע&quot;מ {Math.round(VAT_RATE * 100)}%.
              </p>
            </div>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption>תעריף שכר נוטריון {TARIFF_YEAR}, בשקלים</caption>
                <thead>
                  <tr>
                    <th scope="col">שירות</th>
                    <th scope="col">לפני מע&quot;מ</th>
                    <th scope="col">כולל מע&quot;מ</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICE_ROWS.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" style={{ fontWeight: 600 }}>{r.label}</th>
                      <td>{ils(r.fee)} ₪</td>
                      <td>{ils(withVat(r.fee))} ₪</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={styles.tableWrap} style={{ marginBlockStart: 'var(--s-5)' }}>
              <table className={styles.table}>
                <caption>עותקים ואישורים נוספים באותו מעמד</caption>
                <thead>
                  <tr>
                    <th scope="col">שירות</th>
                    <th scope="col">לפני מע&quot;מ</th>
                    <th scope="col">כולל מע&quot;מ</th>
                  </tr>
                </thead>
                <tbody>
                  {COPY_ROWS.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" style={{ fontWeight: 600 }}>{r.label}</th>
                      <td>{ils(r.fee)} ₪</td>
                      <td>{ils(withVat(r.fee))} ₪</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside style={{ display: 'grid', gap: 'var(--s-5)' }}>
            <div className={`${styles.card} ${styles.cardDark}`}>
              <h2>דוגמה לחישוב</h2>
              <p>אישור חתימה לחותם אחד בבית, בשעות היום, יציאה של עד שעה (כולל הנסיעה):</p>
              <p>
                {FEES.signatureFirst} + {FEES.outsideFirstHour} = {ils(example)} ₪ לפני מע&quot;מ
              </p>
              <span className={styles.big}>{ils(withVat(example))} ₪</span>
              <p>כולל מע&quot;מ, לפני הוצאות נסיעה</p>
              <ButtonLink href="/pricing/calculator/" tone="accent">
                לחישוב המקרה שלכם
              </ButtonLink>
            </div>
            <div className={styles.card}>
              <h2>מקור מחייב</h2>
              <p>
                לפני ההגעה נאמת את המחיר מול התעריף העדכני. המקור המחייב הוא{' '}
                <a href={TARIFF_SOURCE.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-dim)', fontWeight: 700 }}>
                  דף שכר הנוטריונים באתר משרד המשפטים
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="sand" eyebrow="תוספות והבהרות" title="מה עוד חשוב לדעת על המחיר">
        <div className={a.body} style={{ maxInlineSize: '75ch' }}>
          <ul className={a.bullets}>
            <li>
              <strong>שירות מחוץ לשעות:</strong> בין 19:00 ל-08:00 ובימי מנוחה, התעריף הקבוע של הפעולה
              עולה ב-50%. התוספת לא חלה על שכר השירות מחוץ למשרד.
            </li>
            <li>
              <strong>שירות מחוץ למשרד:</strong> הזמן נספר מהרגע שהנוטריון יוצא מהמשרד ועד שהוא חוזר, כולל
              הנסיעה. הוצאות הנסיעה משולמות בנוסף, וכשכמה אנשים מקבלים שירות באותו ביקור הן מתחלקות ביניהם.
            </li>
            <li>
              <strong>שפה זרה:</strong> אישור נוטריוני שנערך בשפה זרה שאינה אנגלית או ערבית כולל תוספת של{' '}
              {FEES.foreignLanguage} ₪.
            </li>
            <li>
              <strong>אפוסטיל:</strong> אגרת בית המשפט משולמת בנפרד. אם אנחנו מטפלים בהנפקה עבורכם, שכר
              הטיפול מוצג מראש.
            </li>
            <li>
              <strong>ייפוי כוח מתמשך:</strong> אינו חלק מתעריף הנוטריונים. המחיר נקבע בהסכם שכר טרחה,
              ואגרת האפוטרופוס הכללי משולמת בנפרד. <Link href="/services/lasting-power-of-attorney/">לפרטים</Link>
            </li>
            <li>
              <strong>כמה מסמכים או חותמים בביקור אחד:</strong> שכר השירות מחוץ למשרד משולם פעם אחת לביקור.
            </li>
            <li>
              <strong>פעולה אחרת:</strong> לפעולה נוטריונית שאין לה שכר קבוע בתקנות, השכר נקבע לפי הכללים
              שבתקנות, ונמסר לכם מראש.
            </li>
          </ul>
        </div>
      </Section>

      <CTASection
        title="רוצים מחיר מדויק?"
        text="שלחו צילום של המסמך בוואטסאפ, ותקבלו מחיר מלא כולל הגעה ומע&quot;מ."
        source="pricing-footer"
        secondary={{ label: 'למחשבון', href: '/pricing/calculator/' }}
      />
    </>
  );
}
