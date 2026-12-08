import Link from 'next/link';
import { CITIES, cityPath, REGIONS, type Region } from '@/content/cities';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { Icon } from '@/components/Icon';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';
import styles from './Pages.module.css';

const PLACES = [
  { icon: 'home' as const, label: 'בתים פרטיים' },
  { icon: 'hospital' as const, label: 'בתי חולים ומחלקות שיקום' },
  { icon: 'building' as const, label: 'דיור מוגן ובתי אבות' },
  { icon: 'briefcase' as const, label: 'משרדים ועסקים' },
  { icon: 'clock' as const, label: 'מוסדות נוספים, בתיאום מראש' },
];

export function AreasPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'אזורי שירות', href: '/areas/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: 'אזורי שירות', description: 'לאן נוטריון עד הבית מגיע.', path: '/areas/' }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero eyebrow="אזורי שירות" title="לאן אנחנו מגיעים"
        lead={`אזור השירות: ${SITE_CONFIG.serviceArea}. ההגעה בדרך כלל באותו יום או למחרת, לפי זמינות.`} />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      {(Object.keys(REGIONS) as Region[]).map((r, i) => (
        <Section key={r} tone={i % 2 ? 'sand' : undefined} eyebrow="איפה אפשר לקבל שירות"
          title={`נוטריון עד הבית ב${REGIONS[r]}`}
          lead={i === 0 ? 'לחצו על העיר שלכם. לא מצאתם אותה? התקשרו, ונבדוק.' : undefined}>
          <ul className={styles.chips}>
            {CITIES.filter((c) => c.region === r).map((c) => (
              <li key={c.slug}>
                <Link href={cityPath(c)}>נוטריון {c.inCity}</Link>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section title="לאיזה מקומות" lead="הנוטריון מגיע לכל מקום שבו נוח לחותם.">
        <ul className={styles.chips}>
          {PLACES.map((p) => (
            <li key={p.label}>
              <Icon name={p.icon} />
              {p.label}
            </li>
          ))}
        </ul>
      </Section>

      <CTASection title="צריכים נוטריון באזור שלכם?" text="התקשרו או שלחו וואטסאפ, ונבדוק זמינות." source="areas-footer" />
    </>
  );
}
