/**
 * Every URL on the site except "/" resolves through here.
 *
 * A single catch-all route gives one place that knows the whole page
 * inventory, which the sitemap and generateStaticParams both read from.
 */

import {
  articlePath,
  audiencePath,
  getArticles,
  getAudiences,
  getServices,
  getTopics,
  servicePath,
  topicPath,
  type Article,
  type Audience,
  type Service,
  type Topic,
} from '@/lib/content';
import { CITIES, cityPath, type City } from '@/content/cities';

export type LegalPageId = 'privacy' | 'terms' | 'accessibility';

export type Route =
  | { kind: 'services' }
  | { kind: 'service'; service: Service }
  | { kind: 'audiences' }
  | { kind: 'audience'; audience: Audience }
  | { kind: 'pricing' }
  | { kind: 'calculator' }
  | { kind: 'how-it-works' }
  | { kind: 'areas' }
  | { kind: 'city'; city: City }
  | { kind: 'knowledge' }
  | { kind: 'topic'; topic: Topic }
  | { kind: 'article'; article: Article }
  | { kind: 'glossary' }
  | { kind: 'checklists' }
  | { kind: 'faq' }
  | { kind: 'about' }
  | { kind: 'contact' }
  | { kind: 'legal'; page: LegalPageId };

export interface StaticRoute {
  path: string;
  route: Route;
  title: string;
  description: string;
}

export const STATIC_ROUTES: StaticRoute[] = [
  {
    path: '/services/',
    route: { kind: 'services' },
    title: 'השירותים שלנו',
    description: 'כל השירותים הנוטריוניים עד הבית: אישור חתימה, ייפוי כוח, צוואה, תצהיר, תרגום, אפוסטיל ועוד.',
  },
  {
    path: '/who-we-serve/',
    route: { kind: 'audiences' },
    title: 'למי זה מתאים',
    description: 'נוטריון לבית חולים, לדיור מוגן, לקשישים ולמרותקי בית, לעסקים, ונוטריון דחוף בערב ובסוף שבוע.',
  },
  {
    path: '/pricing/',
    route: { kind: 'pricing' },
    title: 'מחירון נוטריון 2026',
    description: 'מחירון נוטריון 2026 לפי התעריף הקבוע בתקנות: אישור חתימה, העתק, תרגום, צוואה, תצהיר ושירות מחוץ למשרד.',
  },
  {
    path: '/pricing/calculator/',
    route: { kind: 'calculator' },
    title: 'מחשבון שכר נוטריון 2026',
    description: 'מחשבון שכר נוטריון: בחרו שירות, כמות, שעה ומקום, וקבלו סכום משוער כולל מע"מ לפי תעריף 2026.',
  },
  {
    path: '/how-it-works/',
    route: { kind: 'how-it-works' },
    title: 'איך זה עובד',
    description: 'מהפנייה ועד המסמך החתום: חמישה צעדים פשוטים להזמנת נוטריון עד הבית, ומה כדאי להכין מראש.',
  },
  {
    path: '/areas/',
    route: { kind: 'areas' },
    title: 'אזורי שירות',
    description: 'לאן נוטריון עד הבית מגיע: ערים, בתי חולים ובתי דיור מוגן באזור השירות.',
  },
  {
    path: '/knowledge/',
    route: { kind: 'knowledge' },
    title: 'מרכז ידע',
    description: 'מאמרים על אישורי חתימה, ייפוי כוח, צוואות, מסמכים לחו"ל ונוטריון עד הבית.',
  },
  {
    path: '/knowledge/glossary/',
    route: { kind: 'glossary' },
    title: 'מילון מונחים נוטריוניים',
    description: 'הסבר קצר ופשוט למונחים שתפגשו מול נוטריון: אפוסטיל, אישור קונסולרי, ייפוי כוח מתמשך ועוד.',
  },
  {
    path: '/knowledge/checklists/',
    route: { kind: 'checklists' },
    title: 'רשימות מסמכים לפני הפגישה',
    description: 'מה להכין לפני שהנוטריון מגיע, לפי סוג השירות.',
  },
  {
    path: '/faq/',
    route: { kind: 'faq' },
    title: 'שאלות נפוצות',
    description: 'תשובות קצרות לשאלות הנפוצות על נוטריון עד הבית: השירות, המחירים, המסמכים והחתימה, ומסמכים לחו"ל.',
  },
  {
    path: '/about/',
    route: { kind: 'about' },
    title: 'אודות',
    description: 'הכירו את הנוטריון שמגיע אליכם, ואת העקרונות שמנחים כל פגישה.',
  },
  {
    path: '/contact/',
    route: { kind: 'contact' },
    title: 'הזמנת נוטריון עד הבית',
    description: 'הזמינו נוטריון עד הבית: טופס קצר, טלפון או וואטסאפ עם צילום המסמך.',
  },
  {
    path: '/privacy/',
    route: { kind: 'legal', page: 'privacy' },
    title: 'מדיניות פרטיות',
    description: 'איזה מידע נאסף באתר, לשם מה, ומה אפשר לעשות בנוגע אליו.',
  },
  {
    path: '/terms/',
    route: { kind: 'legal', page: 'terms' },
    title: 'תנאי שימוש',
    description: 'התנאים שחלים על השימוש באתר ובתכניו.',
  },
  {
    path: '/accessibility/',
    route: { kind: 'legal', page: 'accessibility' },
    title: 'הצהרת נגישות',
    description: 'הצהרת הנגישות של האתר ודרכים לפנות בנושא נגישות.',
  },
];

const normalise = (segments: string[]): string =>
  `/${segments.map((s) => decodeURIComponent(s)).filter(Boolean).join('/')}/`;

export function resolveRoute(segments: string[]): Route | null {
  const path = normalise(segments);

  const staticMatch = STATIC_ROUTES.find((r) => r.path === path);
  if (staticMatch) return staticMatch.route;

  const service = getServices().find((s) => servicePath(s) === path);
  if (service) return { kind: 'service', service };

  const audience = getAudiences().find((a) => audiencePath(a) === path);
  if (audience) return { kind: 'audience', audience };

  const city = CITIES.find((c) => cityPath(c) === path);
  if (city) return { kind: 'city', city };

  const topic = getTopics().find((t) => topicPath(t) === path);
  if (topic) return { kind: 'topic', topic };

  const article = getArticles().find((a) => articlePath(a) === path);
  if (article) return { kind: 'article', article };

  return null;
}

/** Every path the site renders, "/" included. Used by the sitemap. */
export function getAllPaths(): string[] {
  return [
    '/',
    ...STATIC_ROUTES.map((r) => r.path),
    ...getServices().map(servicePath),
    ...getAudiences().map(audiencePath),
    ...CITIES.map(cityPath),
    ...getTopics().map(topicPath),
    ...getArticles().map(articlePath),
  ];
}

/** Route params for generateStaticParams on the catch-all segment. */
export function getAllRouteParams(): { path: string[] }[] {
  return getAllPaths()
    .filter((p) => p !== '/')
    .map((p) => ({ path: p.split('/').filter(Boolean) }));
}
