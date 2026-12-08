import Link from 'next/link';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { OrderSection } from '@/components/OrderSection';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs, articleStyles as a } from '@/components/article/parts';
import styles from './Pages.module.css';

const STEPS = [
  { title: 'פנייה', text: 'טלפון, וואטסאפ או טופס. מספרים מה המסמך, מי חותם, איפה ומתי.' },
  { title: 'בדיקה מקדימה', text: 'שולחים צילום של המסמך. אנחנו בודקים שהוא מתאים לאישור נוטריוני ושלא חסר בו דבר, כדי שלא נגיע לחינם.' },
  { title: 'הצעת מחיר ומועד', text: 'מחיר מלא לפי התעריף, כולל שכר היציאה מהמשרד, הוצאות הנסיעה ומע"מ, ומועד מוסכם.' },
  { title: 'הפגישה', text: 'הנוטריון מגיע, מזהה את החותם, מסביר, ומחכה עד שהכול ברור. החתימה נעשית מול הנוטריון.' },
  { title: 'מסירה', text: 'המסמך המאושר נמסר במקום. אם צריך אפוסטיל או תרגום, אנחנו ממשיכים לטפל ומעדכנים.' },
];

const PREPARE = [
  'תעודת זהות או דרכון בתוקף',
  'המסמך המקורי, לא חתום',
  'פרטים מלאים של מקבלי כוח או יורשים',
  'בבית חולים: אישור המחלקה על הביקור',
];

export function HowItWorksPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'איך זה עובד', href: '/how-it-works/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: 'איך זה עובד', description: 'חמישה צעדים להזמנת נוטריון עד הבית.', path: '/how-it-works/' }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero eyebrow="איך זה עובד" title="מהפנייה ועד המסמך החתום – בחמישה צעדים"
        lead="בלי לצאת מהבית, בלי לחכות בתור, ועם מחיר ידוע מראש." />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <ol className={styles.steps} data-count="5">
          {STEPS.map((s) => (
            <li key={s.title} className={styles.step}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="sand" eyebrow="לפני הפגישה" title="מה כדאי להכין">
        <div className={a.body} style={{ maxInlineSize: '70ch' }}>
          <ul className={a.bullets}>
            {PREPARE.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p>
            <Link href="/knowledge/checklists/" style={{ color: 'var(--accent-dim)', fontWeight: 700 }}>
              לרשימות המסמכים המלאות לפי שירות ←
            </Link>
          </p>
        </div>
      </Section>

      <OrderSection source="how-it-works" />
      <CTASection title="מוכנים להתחיל?" text="שלחו צילום של המסמך בוואטסאפ, ונחזור אליכם עם מחיר ומועד." source="how-footer" />
    </>
  );
}
