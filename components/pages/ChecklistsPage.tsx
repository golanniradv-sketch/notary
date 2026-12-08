import Link from 'next/link';
import { getServices, servicePath } from '@/lib/content';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { Icon } from '@/components/Icon';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';
import styles from './Pages.module.css';

const GENERAL = [
  'תעודת זהות או דרכון בתוקף לכל חותם',
  'המסמך המקורי, לא חתום',
  'פינה שקטה עם שולחן ותאורה טובה',
  'משקפי קריאה או מכשיר שמיעה, אם החותם משתמש בהם',
  'בבית חולים: תיאום עם הצוות ושעה שבה החותם ער וצלול',
];

export function ChecklistsPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'מרכז ידע', href: '/knowledge/' },
    { label: 'רשימות מסמכים', href: '/knowledge/checklists/' },
  ];
  const services = getServices().filter((s) => s.bring?.length);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: 'רשימות מסמכים לפני הפגישה', description: 'מה להכין לפני שהנוטריון מגיע.', path: '/knowledge/checklists/' }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero eyebrow="מרכז ידע" title="מה להכין לפני שהנוטריון מגיע"
        lead="רשימות קצרות לפי סוג השירות. אפשר להדפיס את העמוד ולסמן." />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <Section>
        <div className={styles.checklists}>
          <section className={styles.checklist}>
            <h2><Icon name="home" />לכל ביקור</h2>
            <ul>
              {GENERAL.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </section>
          {services.map((s) => (
            <section key={s.slug} className={styles.checklist}>
              <h2><Icon name={s.icon} />{s.name}</h2>
              <ul>
                {s.bring!.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <Link href={servicePath(s)}>על השירות ←</Link>
            </section>
          ))}
        </div>
      </Section>
      <CTASection title="הכול מוכן?" text="התקשרו או שלחו וואטסאפ, ונקבע מועד." source="checklists-footer" />
    </>
  );
}
