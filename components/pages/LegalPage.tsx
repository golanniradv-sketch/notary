import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';
import { PhoneLink } from '@/components/ContactActions';
import { SITE_CONFIG, mailtoUrl } from '@/lib/siteConfig';
import type { LegalPageId } from '@/lib/routes';
import styles from './LegalPage.module.css';

interface LegalContent {
  path: string;
  title: string;
  lead: string;
  sections: { heading: string; paragraphs: string[] }[];
}

/* TODO: have the policies reviewed before launch. */
const CONTENT: Record<LegalPageId, LegalContent> = {
  privacy: {
    path: '/privacy/',
    title: 'מדיניות פרטיות',
    lead: 'איזה מידע נאסף באתר, לשם מה, ומה אפשר לעשות בנוגע אליו.',
    sections: [
      {
        heading: 'איזה מידע נאסף',
        paragraphs: [
          'האתר אוסף מידע שאתם מוסרים ביוזמתכם בטופס ההזמנה: שם, טלפון, כתובת אימייל אם מסרתם, סוג השירות, מספר החותמים, המיקום והעיר, המועד המבוקש, דרך מועדפת לחזרה וההערות שכתבתם.',
          'בנוסף עשוי להיאסף מידע טכני סטנדרטי על השימוש באתר, כגון עמודים שנצפו ומקור ההגעה. מידע זה נאסף בצורה מצטברת ואינו נועד לזהות אתכם אישית.',
        ],
      },
      {
        heading: 'למה משמש המידע',
        paragraphs: [
          'המידע שנמסר בטופס משמש אך ורק לצורך חזרה אליכם, תיאום הביקור ומתן השירות. איננו מוכרים, משכירים או מעבירים את פרטיכם לצדדים שלישיים למטרות שיווק.',
        ],
      },
      {
        heading: 'מסמכים שאתם שולחים',
        paragraphs: [
          'צילומי מסמכים שתשלחו בוואטסאפ או באימייל משמשים רק לבדיקה מקדימה ולהכנת הביקור. מומלץ להסתיר מספרי חשבון ופרטים רגישים שאינם נחוצים לבדיקה.',
        ],
      },
      {
        heading: 'כלי מדידה',
        paragraphs: [
          'נכון למועד זה לא מוטמעים באתר כלי מדידה או פרסום חיצוניים. אם וכאשר יוטמעו כלים כאלה, מדיניות זו תעודכן בהתאם ותצוין בה זהות הכלי ומטרתו.',
        ],
      },
      {
        heading: 'שמירת מידע ואבטחה',
        paragraphs: [
          'המידע נשמר למשך הזמן הדרוש לטיפול בפנייה ובהתאם לחובות שמירת המסמכים החלות על נוטריונים. אנו נוקטים אמצעים סבירים לאבטחת המידע, אך אין באפשרות אף גורם להבטיח אבטחה מוחלטת בהעברת מידע ברשת.',
        ],
      },
      {
        heading: 'הזכויות שלכם',
        paragraphs: [
          'אתם רשאים לבקש לעיין במידע שנשמר עליכם, לתקן אותו או לבקש את מחיקתו, בכפוף לחובות השמירה שבדין.',
        ],
      },
    ],
  },
  terms: {
    path: '/terms/',
    title: 'תנאי שימוש',
    lead: 'התנאים שחלים על השימוש באתר ובתכניו.',
    sections: [
      {
        heading: 'אופי התוכן',
        paragraphs: [
          'התכנים באתר הם מידע כללי על שירותים נוטריוניים. הם אינם ייעוץ משפטי ואינם מתחשבים בנסיבות הפרטניות של אף אדם.',
        ],
      },
      {
        heading: 'מחירים',
        paragraphs: [
          'המחירים באתר מוצגים לפי תעריף שכר הנוטריונים שפורסם לשנה הנוכחית. התעריף מתעדכן מעת לעת, ובכל מקרה של סתירה גובר התעריף הרשמי. המחיר הסופי לכל ביקור נמסר לפני ההגעה.',
          'המחשבון באתר נותן הערכה בלבד, ואינו כולל אגרות חיצוניות או תוספות שאינן מופיעות בו.',
        ],
      },
      {
        heading: 'ביצוע הפעולה הנוטריונית',
        paragraphs: [
          'הנוטריון רשאי, ולעתים חייב, לסרב לבצע פעולה אם אינו משוכנע בזהות החותם, בהבנתו או ברצונו החופשי, או אם המסמך אינו מתאים לאישור נוטריוני.',
        ],
      },
      {
        heading: 'קניין רוחני',
        paragraphs: [
          'התכנים והעיצוב באתר מוגנים בזכויות יוצרים. אין להעתיק או לפרסם תוכן מהאתר ללא אישור בכתב, למעט ציטוט קצר בליווי קישור למקור.',
        ],
      },
      {
        heading: 'קישורים חיצוניים והגבלת אחריות',
        paragraphs: [
          'האתר מפנה לאתרים רשמיים של גופי ממשל. אין לנו שליטה על תוכנם או על זמינותם. השימוש באתר נעשה על אחריות המשתמש.',
        ],
      },
    ],
  },
  accessibility: {
    path: '/accessibility/',
    title: 'הצהרת נגישות',
    lead: 'מה נעשה כדי שהאתר יהיה שמיש לכמה שיותר אנשים.',
    sections: [
      {
        heading: 'המחויבות שלנו',
        paragraphs: [
          'רבים מהפונים אלינו הם אנשים מבוגרים, בני משפחה מלווים ואנשים במצבים רפואיים מורכבים. נגישות היא לכן חלק מהותי מהשירות.',
          'האתר נבנה בהתאם להנחיות WCAG 2.1 ברמה AA ככל שניתן.',
        ],
      },
      {
        heading: 'מה יושם באתר',
        paragraphs: [
          'מבנה כותרות סמנטי בכל עמוד; ניווט מלא באמצעות מקלדת עם סימון מיקוד ברור; יחסי ניגודיות תקינים בין טקסט לרקע; תוויות מפורשות לכל שדה בטופס; קישור דילוג לתוכן הראשי; והתאמה למסכים קטנים ולהגדלת טקסט.',
          'האתר תומך בכיווניות RTL מלאה, וכפתורי החיוג והוואטסאפ זמינים בכל עמוד גם בטלפון.',
        ],
      },
      {
        heading: 'מגבלות ידועות',
        paragraphs: ['ייתכנו עמודים או רכיבים שטרם הותאמו במלואם. אנו פועלים לתקן זאת באופן שוטף.'],
      },
      {
        heading: 'נתקלתם בבעיה?',
        paragraphs: [
          'אם נתקלתם בקושי בשימוש באתר, נשמח לשמוע ולתקן. אפשר לפנות אלינו בטלפון או בוואטסאפ, ונשתדל לספק את המידע בדרך חלופית.',
        ],
      },
    ],
  },
};

export function LegalPage({ page }: { page: LegalPageId }) {
  const content = CONTENT[page];
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: content.title, href: content.path },
  ];
  const mail = mailtoUrl();

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: content.title, description: content.lead, path: content.path }),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero title={content.title} lead={content.lead} />

      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <div className={styles.doc}>
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}

          <section>
            <h2>יצירת קשר בנושא עמוד זה</h2>
            <p>
              בטלפון או בוואטסאפ: <PhoneLink source={`legal:${page}`} />
              {mail && SITE_CONFIG.email && (
                <>
                  , או באימייל: <a href={mail} dir="ltr">{SITE_CONFIG.email}</a>
                </>
              )}
              .
            </p>
            <p className={styles.updated}>
              עודכן לאחרונה: {new Intl.DateTimeFormat('he-IL', { dateStyle: 'long' }).format(new Date('2026-12-08'))}
              {' · '}
              {SITE_CONFIG.siteName}
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
