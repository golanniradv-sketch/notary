import { getServices } from '@/lib/content';
import { ContactForm } from '@/components/ContactForm';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';
import { WhatsAppButton, CallButton, PhoneLink } from '@/components/ContactActions';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { SITE_CONFIG, filled, mailtoUrl } from '@/lib/siteConfig';
import styles from './ContactPage.module.css';

const PLACES = [
  { title: 'בבית', text: 'בסלון, בקצב של החותם, עם בני המשפחה שהוא בוחר.' },
  { title: 'בבית החולים', text: 'בתיאום עם צוות המחלקה, בשעה שבה החותם ער וצלול.' },
  { title: 'בדיור המוגן או בבית האבות', text: 'בחדר או בלובי. אפשר לאחד כמה דיירים בביקור אחד.' },
  { title: 'במשרד', text: 'כל מורשי החתימה והמסמכים בביקור אחד.' },
];

export function ContactPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'הזמנת נוטריון', href: '/contact/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: 'הזמנת נוטריון עד הבית', description: 'הזמינו נוטריון עד הבית.', path: '/contact/' }),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="צור קשר"
        title="הזמינו נוטריון עד הבית"
        lead={'מלאו את הפרטים ונחזור אליכם בהקדם, בכל יום ובכל שעה. אפשר גם להתקשר או לשלוח וואטסאפ עם צילום המסמך.'}
      />

      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <div className={styles.layout}>
          <div>
            <h2 className={styles.formTitle}>טופס הזמנה</h2>
            <p className={styles.formLead}>השדות המסומנים בכוכבית הם שדות חובה.</p>
            <ContactForm services={getServices().map((s) => s.name)} />
          </div>

          <aside className={styles.aside}>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>פרטי התקשרות</h2>
              <ul className={styles.details}>
                <li>
                  <span>טלפון ווואטסאפ</span>
                  <PhoneLink className={styles.value} source="contact-page" />
                </li>
                {SITE_CONFIG.email && (
                  <li>
                    <span>אימייל</span>
                    <a href={mailtoUrl() ?? undefined} className={styles.value} dir="ltr">
                      {SITE_CONFIG.email}
                    </a>
                  </li>
                )}
                <li>
                  <span>שעות פעילות</span>
                  <span className={styles.value}>{SITE_CONFIG.hours}</span>
                </li>
                {filled(SITE_CONFIG.officeAddress) && (
                  <li>
                    <span>כתובת המשרד</span>
                    <span className={styles.value}>{SITE_CONFIG.officeAddress}</span>
                  </li>
                )}
              </ul>
              <div className={styles.actions}>
                <CallButton tone="accent" block source="contact-page" />
                <WhatsAppButton block source="contact-page" />
              </div>
            </div>

            <div className={styles.card}>
              <h2 className={styles.cardTitle}>לאן אנחנו מגיעים</h2>
              <ul className={styles.places}>
                {PLACES.map((p) => (
                  <li key={p.title}>
                    <strong>{p.title}</strong>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
