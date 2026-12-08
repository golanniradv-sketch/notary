import type { Metadata } from 'next';
import Link from 'next/link';
import { audiencePath, getArticle, getAudiences, getFaqGroups, getService, servicePath } from '@/lib/content';
import { FEES, TARIFF_YEAR, withVat } from '@/content/pricing';
import { HOME_FAQ } from '@/content/faq';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { faqSchema, JsonLd } from '@/lib/schema';
import { Hero } from '@/components/home/Hero';
import { Icon } from '@/components/Icon';
import { Section } from '@/components/ui/Section';
import { ArticleCard, CardGrid, ServiceCard } from '@/components/Cards';
import { OrderSection } from '@/components/OrderSection';
import { ButtonLink } from '@/components/ui/Button';
import { CallButton, WhatsAppButton } from '@/components/ContactActions';
import { FaqList, articleStyles } from '@/components/article/parts';
import type { IconName } from '@/lib/content';
import pages from '@/components/pages/Pages.module.css';
import styles from '@/components/home/Home.module.css';

export const metadata: Metadata = {
  title: { absolute: `${SITE_CONFIG.siteName} – נוטריון שמגיע אליכם, בבית, בבית החולים ובמשרד` },
  description: SITE_CONFIG.description,
  alternates: { canonical: '/' },
};

const TRUST: { title: string; text: string; icon: IconName }[] = [
  { title: 'נוטריון מוסמך', text: 'מטעם משרד המשפטים', icon: 'apostille' },
  { title: 'הגעה עד הבית', text: 'גם באותו יום, לפי זמינות', icon: 'home' },
  { title: `מחיר לפי תעריף ${TARIFF_YEAR}`, text: 'של משרד המשפטים, ידוע מראש', icon: 'signature' },
  { title: 'שירות בכמה שפות', text: SITE_CONFIG.notary.languages, icon: 'translate' },
];

const HOME_SERVICES = [
  'signature-authentication',
  'lasting-power-of-attorney',
  'notarial-will',
  'notarial-translation',
  'certified-copy',
  'apostille',
  'life-certificate',
  'affidavit',
];

const PLACES: { label: string; note: string; icon: IconName }[] = [
  { label: 'בתים פרטיים', note: 'בסלון, בקצב שלכם', icon: 'home' },
  { label: 'בתי חולים ומחלקות שיקום', note: 'בתיאום עם הצוות', icon: 'hospital' },
  { label: 'דיור מוגן ובתי אבות', note: 'בחדר או בלובי', icon: 'building' },
  { label: 'משרדים ועסקים', note: 'כל החותמים בביקור אחד', icon: 'briefcase' },
];

const STEPS = [
  { title: 'מתקשרים או שולחים וואטסאפ', text: 'מספרים מה צריך, ומקבלים הצעת מחיר ברורה לפי התעריף.' },
  { title: 'קובעים מועד', text: 'הנוטריון מגיע לבית, לבית החולים, לדיור המוגן או למשרד.' },
  { title: 'חותמים ומקבלים', text: 'המסמך נחתם ומאושר במקום, ואם צריך, נשלח לאפוסטיל או לתרגום.' },
];

const HOME_ARTICLES = [
  'power-of-attorney/lasting-power-of-attorney-guide',
  'wills/notarial-will-guide',
  'home-visit/notary-in-hospital',
];

export default function HomePage() {
  const groups = getFaqGroups();
  const faq = HOME_FAQ.map(([g, i]) => groups.find((x) => x.id === g)?.items[i]).filter(
    (x): x is NonNullable<typeof x> => Boolean(x),
  );
  const example = FEES.signatureFirst + FEES.outsideFirstHour;

  return (
    <>
      <JsonLd data={[faqSchema(faq)]} />

      <Hero />

      <div className={styles.trustBar}>
        <div className="container">
          <div className={styles.trustGrid}>
            {TRUST.map((t) => (
              <div key={t.title} className={styles.trustItem}>
                <Icon name={t.icon} className={styles.trustIcon} />
                <span className={styles.trustText}>
                  <strong>{t.title}</strong>
                  <span>{t.text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why */}
      <Section>
        <div className={styles.split}>
          <div className={styles.splitBody}>
            <span className="eyebrow">למה נוטריון עד הבית?</span>
            <h2 className={styles.splitTitle}>כשמי שהכי צריך נוטריון לא יכול להגיע אליו</h2>
            <p className={styles.splitText}>
              יש רגעים שבהם דווקא מי שהכי צריך נוטריון לא יכול להגיע אליו: הורה מאושפז, קרוב משפחה
              מבוגר שלא יוצא מהבית, או פשוט יום עמוס מדי. בדיוק בשביל זה אנחנו כאן. הנוטריון מגיע
              אליכם עם כל מה שצריך, מוודא זהות ורצון חופשי, ומשאיר אתכם עם מסמך חתום ומאושר.
            </p>
            <div className={styles.splitActions}>
              <CallButton tone="accent" size="lg" source="home-why" />
              <ButtonLink href="/how-it-works/" tone="outline" size="lg">איך זה עובד</ButtonLink>
            </div>
          </div>
          <div>
            <ul className={styles.places}>
              {PLACES.map((p) => (
                <li key={p.label} className={styles.place}>
                  <Icon name={p.icon} />
                  <span>
                    {p.label}
                    <small>{p.note}</small>
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.areaNote}>
              אזור שירות: {SITE_CONFIG.serviceArea}. <Link href="/areas/">לאזורי השירות</Link>
            </p>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section tone="sand" eyebrow="השירותים שלנו" title="כל מה שנוטריון עושה – אצלכם"
        lead="בחרו שירות כדי לראות מה מביאים, איך זה עובד וכמה זה עולה.">
        <CardGrid cols={4}>
          {HOME_SERVICES.map(getService).map((s, i) => (
            <ServiceCard key={s.slug} title={s.name} text={s.card} href={servicePath(s)}
              icon={<Icon name={s.icon} />} cta="לפרטים" featured={i === 0} />
          ))}
        </CardGrid>
        <div className={styles.more}>
          <ButtonLink href="/services/" tone="outline">לכל 11 השירותים</ButtonLink>
        </div>
      </Section>

      {/* How it works */}
      <Section eyebrow="איך זה עובד" title="שלושה צעדים, ואתם עם מסמך חתום">
        <ol className={pages.steps} data-count="3">
          {STEPS.map((s) => (
            <li key={s.title} className={pages.step}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Who we serve */}
      <Section tone="dark" size="lg" eyebrow="למי זה מתאים" title="מגיעים לאן שאתם נמצאים" align="center"
        lead="בתים פרטיים, בתי חולים, דיור מוגן, משרדים – ומקרים דחופים גם בערב ובשישי.">
        <CardGrid cols={3} onDark>
          {getAudiences().map((a) => (
            <ServiceCard key={a.slug} title={a.name} text={a.card} href={audiencePath(a)}
              icon={<Icon name={a.icon} />} cta="לפרטים" />
          ))}
        </CardGrid>
      </Section>

      {/* Price */}
      <Section>
        <div className={styles.split}>
          <div className={styles.splitBody}>
            <span className="eyebrow">מחיר שקוף, לפי החוק</span>
            <h2 className={styles.splitTitle}>אותו מחיר אצל כל נוטריון. אצלנו גם בלי הפתעות.</h2>
            <p className={styles.splitText}>
              שכר הנוטריון קבוע בתקנות ומתעדכן מדי שנה. ב-{TARIFF_YEAR} אישור חתימה ראשון עולה{' '}
              {FEES.signatureFirst} ₪ לפני מע&quot;מ, ושירות מחוץ למשרד מתומחר לפי שעה, גם הוא בתעריף
              הקבוע. לפני כל הגעה תקבלו מחיר מלא.
            </p>
            <div className={styles.splitActions}>
              <ButtonLink href="/pricing/" tone="accent" size="lg">למחירון המלא</ButtonLink>
              <ButtonLink href="/pricing/calculator/" tone="outline" size="lg">למחשבון</ButtonLink>
            </div>
          </div>
          <div className={styles.priceCard}>
            <span className="eyebrow">דוגמה לחישוב</span>
            <div className={styles.priceRow}><span>אישור חתימה, חותם אחד</span><span>{FEES.signatureFirst} ₪</span></div>
            <div className={styles.priceRow}><span>שירות מחוץ למשרד, יציאה של עד שעה</span><span>{FEES.outsideFirstHour} ₪</span></div>
            <div className={styles.priceRow}><span>מע&quot;מ</span><span>{(withVat(example) - example).toFixed(2)} ₪</span></div>
            <div className={styles.priceTotal}><span>סה&quot;כ</span><strong>{withVat(example).toFixed(2)} ₪</strong></div>
            <span className={styles.priceCaption}>בשעות היום, בבית, לפני הוצאות נסיעה. תעריף {TARIFF_YEAR}.</span>
          </div>
        </div>
      </Section>

      {/* Knowledge */}
      <Section tone="sand" eyebrow="ממרכז הידע" title="כדאי לקרוא לפני הפגישה">
        <CardGrid cols={3}>
          {HOME_ARTICLES.map(getArticle).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </CardGrid>
        <div className={styles.more}>
          <ButtonLink href="/knowledge/" tone="outline">למרכז הידע</ButtonLink>
        </div>
      </Section>

      {/*
        Reviews: per the content plan, embed three real Google reviews here once
        the business profile has them. Never write or paraphrase reviews.
      */}

      {/* FAQ */}
      <Section eyebrow="שאלות נפוצות" title="לפני שמזמינים">
        <div className={styles.faqGrid}>
          <div className={articleStyles.body}>
            <FaqList items={faq} title="" />
          </div>
          <aside className={styles.faqAside}>
            <h3>לא מצאתם תשובה?</h3>
            <p>כתבו לנו בוואטסאפ, ונענה בהקדם. אפשר לצרף צילום של המסמך.</p>
            <WhatsAppButton tone="accent" block source="home-faq" />
            <Link href="/faq/" className={styles.link}>לכל השאלות והתשובות ←</Link>
          </aside>
        </div>
      </Section>

      <OrderSection source="home-order" />
    </>
  );
}
