import Link from 'next/link';
import { CITIES, cityPath, getCity, type City } from '@/content/cities';
import { FEES } from '@/content/pricing';
import { articlePath, getArticlesByTopic, getService, servicePath } from '@/lib/content';
import { LinkBudget, linkify } from '@/lib/internalLinks';
import { whatsappMessageFor } from '@/lib/siteConfig';
import { breadcrumbSchema, faqSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CardGrid, ServiceCard } from '@/components/Cards';
import { CTASection } from '@/components/CTASection';
import { CallButton, PhoneLink, WhatsAppButton } from '@/components/ContactActions';
import { Icon } from '@/components/Icon';
import { OrderSection } from '@/components/OrderSection';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs, FaqList } from '@/components/article/parts';
import styles from './Pages.module.css';

const COMMON_SERVICES = [
  'signature-authentication',
  'notarial-will',
  'lasting-power-of-attorney',
  'power-of-attorney',
  'affidavit',
  'notarial-translation',
  'apostille',
  'life-certificate',
];

export const cityTitle = (c: City) => `נוטריון ${c.inCity} – נוטריון עד הבית ${c.name}`;
export const cityDescription = (c: City) =>
  `נוטריון עד הבית ${c.inCity}: אישור חתימה, צוואה, ייפוי כוח, תרגום ואפוסטיל, בבית, בבית החולים או במשרד. מחיר לפי התעריף הקבוע בחוק.`;

export function cityFaq(c: City) {
  return [
    {
      q: `כמה עולה נוטריון עד הבית ${c.inCity}?`,
      a: `המחיר זהה בכל הארץ וקבוע בתקנות: שכר הפעולה עצמה, ועוד ${FEES.outsideFirstHour} ש"ח לפני מע"מ לשעה הראשונה של שירות מחוץ למשרד, ו-${FEES.outsideExtraHalfHour} ש"ח לכל חצי שעה נוספת. לפני ההגעה תקבלו מחיר מלא כולל מע"מ.`,
    },
    {
      q: `תוך כמה זמן נוטריון יכול להגיע ${c.inCity}?`,
      a: 'בדרך כלל באותו יום או למחרת, לפי זמינות. במקרה דחוף, למשל אשפוז, התקשרו ונעשה מאמץ להגיע מהר ככל האפשר.',
    },
    {
      q: `הנוטריון מגיע גם לבית חולים ${c.inCity} והסביבה?`,
      a: `כן. הנוטריון מגיע ליד מיטת המאושפז, ובודק שהחותם מבין על מה הוא חותם ופועל מרצונו. בין המקומות שאנחנו מגיעים אליהם באזור: ${c.places.join(', ')}.`,
    },
  ];
}

export function CityPage({ city }: { city: City }) {
  const path = cityPath(city);
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'אזורי שירות', href: '/areas/' },
    { label: `נוטריון ${city.inCity}`, href: path },
  ];
  const message = whatsappMessageFor(`נוטריון ${city.inCity}`);
  const links = new LinkBudget(path);
  const faq = cityFaq(city);
  const neighbours = city.neighbours.map(getCity).filter((c): c is City => Boolean(c));
  const urgentAll = getArticlesByTopic('urgent');
  const urgent = [
    ...urgentAll.filter((a) => a.cities?.includes(city.slug)),
    ...urgentAll.filter((a) => !a.cities?.includes(city.slug)),
  ].slice(0, 6);
  const others = CITIES.filter((c) => c.slug !== city.slug && !city.neighbours.includes(c.slug));

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: cityTitle(city), description: cityDescription(city), path }),
          breadcrumbSchema(crumbs),
          faqSchema(faq),
        ]}
      />
      <PageHero eyebrow={`אזור שירות: ${city.name}`} title={`נוטריון עד הבית ${city.inCity}`}>
        <div className={styles.actions} style={{ marginBlockStart: 'var(--s-3)' }}>
          <CallButton tone="accent" size="lg" source={`city:${city.slug}`} />
          <WhatsAppButton tone="ghostLight" size="lg" message={message} source={`city:${city.slug}`} />
        </div>
      </PageHero>
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <div className={styles.intro}>
          <div className={styles.prose}>
            {city.intro.map((p) => (
              <p key={p} className="lead">{linkify(p, links)}</p>
            ))}
            <h2>לאן הנוטריון מגיע {city.inCity}</h2>
            <ul>
              {city.places.map((p) => (
                <li key={p}>{linkify(p, links)}</li>
              ))}
            </ul>
            <p>
              המחיר {city.inCity} זהה למחיר בכל הארץ, כי שכר הנוטריון קבוע בתקנות. תמורת ההגעה משולם
              תעריף &quot;שירות מחוץ למשרד&quot;, ואת הסכום המלא תקבלו מראש.{' '}
              <Link href="/pricing/">למחירון המלא</Link> או <Link href="/pricing/calculator/">למחשבון</Link>.
            </p>
          </div>
          <aside className={styles.introCard}>
            <Icon name="home" />
            <h2>נוטריון {city.inCity}</h2>
            <p>שלחו צילום של המסמך בוואטסאפ או התקשרו. נחזור עם מחיר מלא ומועד הגעה.</p>
            <PhoneLink className={styles.phone} source={`city-card:${city.slug}`} />
          </aside>
        </div>
      </Section>

      <Section tone="sand" eyebrow={`שירותים ${city.inCity}`} title="מה אפשר לעשות בביקור בית">
        <CardGrid cols={4}>
          {COMMON_SERVICES.map(getService).map((s) => (
            <ServiceCard key={s.slug} title={`${s.name} ${city.inCity}`} text={s.card} href={servicePath(s)}
              icon={<Icon name={s.icon} />} cta="לפרטים" />
          ))}
        </CardGrid>
      </Section>

      <Section eyebrow={`מצבים דחופים ${city.inCity}`} title="כשצריך נוטריון עוד היום">
        <ul className={styles.chips}>
          {urgent.map((a) => (
            <li key={a.slug}><Link href={articlePath(a)}>{a.keyword}</Link></li>
          ))}
        </ul>
        <p style={{ marginBlockStart: 'var(--s-5)' }}>
          <Link href="/knowledge/urgent/">לכל המדריכים למצבים דחופים</Link>
        </p>
      </Section>

      <Section>
        <div className={styles.prose}>
          <FaqList items={faq} title={`שאלות על נוטריון ${city.inCity}`} />
        </div>
      </Section>

      <Section tone="sand" eyebrow="אזורי שירות" title={`נוטריון בערים הסמוכות ל${city.name}`}>
        <ul className={styles.chips}>
          {neighbours.map((c) => (
            <li key={c.slug}><Link href={cityPath(c)}>נוטריון {c.inCity}</Link></li>
          ))}
        </ul>
        <p style={{ marginBlockStart: 'var(--s-5)' }}>
          אנחנו מגיעים גם ל:{' '}
          {others.map((c, i) => (
            <span key={c.slug}>
              <Link href={cityPath(c)}>{c.name}</Link>
              {i < others.length - 1 ? ', ' : ''}
            </span>
          ))}
          . <Link href="/areas/">לכל אזורי השירות</Link>
        </p>
      </Section>

      <OrderSection source={`city-form:${city.slug}`} />

      <CTASection title={`צריכים נוטריון ${city.inCity}?`} text="כתבו לנו בוואטסאפ ונחזור אליכם בהקדם."
        message={message} source={`city-footer:${city.slug}`} />
    </>
  );
}
