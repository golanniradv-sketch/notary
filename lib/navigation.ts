import { audiencePath, getAudiences, getServices, getTopics, servicePath, topicPath } from '@/lib/content';

export interface NavChild {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  children: NavChild[];
}

export interface NavItem {
  label: string;
  href: string;
  /** Present on items that open a mega menu. */
  groups?: NavGroup[];
  /** Shown as the promoted panel inside the mega menu. */
  feature?: { title: string; text: string; href: string };
}

export function getPrimaryNav(): NavItem[] {
  const services = getServices().map((s) => ({ label: s.name, href: servicePath(s) }));
  const half = Math.ceil(services.length / 2);

  return [
    {
      label: 'שירותים',
      href: '/services/',
      groups: [
        { label: 'אישורים נוטריוניים', children: services.slice(0, half) },
        { label: 'מסמכים ותעודות', children: services.slice(half) },
      ],
      feature: {
        title: 'כמה זה יעלה?',
        text: 'מחשבון שכר נוטריון לפי התעריף הרשמי, כולל הגעה ומע"מ.',
        href: '/pricing/calculator/',
      },
    },
    {
      label: 'למי זה מתאים',
      href: '/who-we-serve/',
      groups: [
        {
          label: 'לאן אנחנו מגיעים',
          children: getAudiences().map((a) => ({ label: a.name, href: audiencePath(a) })),
        },
      ],
      feature: {
        title: 'צריכים נוטריון היום?',
        text: 'הגעה באותו יום לפי זמינות, כולל ערבים ושישי.',
        href: '/who-we-serve/urgent/',
      },
    },
    { label: 'מחירון', href: '/pricing/' },
    { label: 'איך זה עובד', href: '/how-it-works/' },
    {
      label: 'מרכז ידע',
      href: '/knowledge/',
      groups: [
        { label: 'נושאים', children: getTopics().map((t) => ({ label: t.name, href: topicPath(t) })) },
        {
          label: 'עוד במרכז הידע',
          children: [
            { label: 'שאלות נפוצות', href: '/faq/' },
            { label: 'מילון מונחים', href: '/knowledge/glossary/' },
            { label: 'רשימות מסמכים', href: '/knowledge/checklists/' },
          ],
        },
      ],
    },
    { label: 'אודות', href: '/about/' },
    { label: 'צור קשר', href: '/contact/' },
  ];
}

export interface FooterColumn {
  title: string;
  links: NavChild[];
}

export function getFooterColumns(): FooterColumn[] {
  return [
    {
      title: 'שירותים',
      links: getServices()
        .slice(0, 8)
        .map((s) => ({ label: s.name, href: servicePath(s) })),
    },
    {
      title: 'מידע שימושי',
      links: [
        { label: 'מחירון 2026', href: '/pricing/' },
        { label: 'מחשבון שכר נוטריון', href: '/pricing/calculator/' },
        { label: 'אזורי שירות', href: '/areas/' },
        { label: 'שאלות נפוצות', href: '/faq/' },
        { label: 'מרכז ידע', href: '/knowledge/' },
        { label: 'נוטריון דחוף', href: '/who-we-serve/urgent/' },
      ],
    },
  ];
}

export const LEGAL_LINKS: NavChild[] = [
  { label: 'אודות', href: '/about/' },
  { label: 'צור קשר', href: '/contact/' },
  { label: 'מדיניות פרטיות', href: '/privacy/' },
  { label: 'תנאי שימוש', href: '/terms/' },
  { label: 'הצהרת נגישות', href: '/accessibility/' },
];
