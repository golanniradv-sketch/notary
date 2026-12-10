import { SITE_CONFIG, filled } from '@/lib/siteConfig';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/ui/Section';
import { CTASection } from '@/components/CTASection';
import { Breadcrumbs } from '@/components/article/parts';
import styles from './AboutPage.module.css';

const VALUES = [
  { title: 'סבלנות וכבוד', text: 'נותנים לחותם את הזמן שהוא צריך, ומסבירים בגובה העיניים.' },
  { title: 'דיוק משפטי', text: 'מוודאים שהחותם מבין בדיוק על מה הוא חותם ושהוא עושה זאת מרצונו. זה מה שהופך את המסמך לחזק.' },
  { title: 'שקיפות במחיר', text: 'מחיר לפי התעריף הקבוע בחוק, מוצג במלואו לפני ההגעה. בלי הפתעות.' },
];

export function AboutPage() {
  const { notary } = SITE_CONFIG;
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'אודות', href: '/about/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: 'אודות', description: 'הכירו את הנוטריון שמגיע אליכם.', path: '/about/' }),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero eyebrow="אודות" title="נעים להכיר" lead="הנוטריון בא אליכם, לא להפך." />

      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <div className={styles.intro}>
          <div className={`prose ${styles.introText}`}>
            <p>
              אני עורך דין ונוטריון מוסמך
              {filled(notary.since) ? ` משנת ${notary.since}` : ''}
              {filled(notary.licenseNumber) ? `, מספר רישיון נוטריון ${notary.licenseNumber}` : ''}. הקמתי את &quot;נוטריון עד הבית&quot; אחרי שראיתי שוב ושוב משפחות
              שמתרוצצות כדי להביא הורה מבוגר למשרד, או נתקעות כי מישהו מאושפז. השירות שלי בנוי על
              רעיון פשוט: הנוטריון בא אליכם, לא להפך.
            </p>
            <p>
              בכל פגישה אני מקפיד על שלושה דברים: לוודא שהחותם מבין בדיוק על מה הוא חותם, לוודא שהוא
              חותם מרצונו, ולתת לו את הזמן שהוא צריך. זה מה שהופך את המסמך לחזק גם שנים אחרי.
            </p>
            <ul className={styles.creds}>
              <li>
                נוטריון מוסמך מטעם משרד המשפטים
                {filled(notary.licenseNumber) ? `, רישיון מס׳ ${notary.licenseNumber}` : ''}
              </li>
              <li>חבר לשכת עורכי הדין</li>
              <li>זמין בכל יום, 24 שעות ביממה</li>
              {filled(notary.lpaTrained) && <li>{notary.lpaTrained}</li>}
              {filled(notary.languages) && <li>שפות: {notary.languages}</li>}
            </ul>
          </div>
          {/* TODO: replace with a real photo of the notary (trust matters here). */}
          <div className={styles.photo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/seal-lg.webp`} alt="החותם של נוטריון עד הבית"
              style={{ width: '70%', height: 'auto' }} />
          </div>
        </div>
      </Section>

      <Section tone="sand" eyebrow="הערכים שלנו" title="שלושה דברים שלא מתפשרים עליהם">
        <div className={styles.principles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))' }}>
          {VALUES.map((v) => (
            <div key={v.title} className={styles.principle}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection title="נשמח להגיע אליכם" text="התקשרו או שלחו וואטסאפ, ונקבע מועד שנוח לכם." source="about" />
    </>
  );
}
