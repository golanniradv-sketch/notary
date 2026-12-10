import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * Contextual internal links: the first time a key phrase appears in the body
 * text of a page, it becomes a link to the page that owns that phrase. Google
 * reads descriptive anchor text as a strong hint about what the target page is
 * about, and visitors get a one-click path to the next relevant page.
 *
 * Rules: each target is linked at most once per page, a page never links to
 * itself, and longer phrases are tried first so that "ייפוי כוח מתמשך" wins
 * over "ייפוי כוח".
 */
const TARGETS: { href: string; phrases: string[] }[] = [
  { href: '/who-we-serve/airport/', phrases: ['נמל התעופה בן גוריון', 'נמל התעופה', 'שדה התעופה', 'נתב"ג', 'נתבג'] },
  { href: '/knowledge/urgent/minor-travel-consent-home/', phrases: ['אישור יציאה לקטין', 'יציאת קטין'] },
  { href: '/knowledge/urgent/irrevocable-poa-tonight/', phrases: ['ייפוי כוח בלתי חוזר'] },
  { href: '/knowledge/urgent/revoke-power-of-attorney/', phrases: ['ביטול ייפוי כוח'] },
  { href: '/knowledge/urgent/single-status-affidavit-embassy/', phrases: ['תצהיר רווקות'] },
  { href: '/knowledge/urgent/medical-poa-before-surgery/', phrases: ['ייפוי כוח רפואי'] },
  { href: '/services/lasting-power-of-attorney/', phrases: ['ייפוי כוח מתמשך', 'ייפוי הכוח המתמשך'] },
  { href: '/services/power-of-attorney/', phrases: ['ייפוי כוח נוטריוני', 'ייפוי כוח'] },
  { href: '/services/signature-authentication/', phrases: ['אישור חתימה', 'אימות חתימה'] },
  { href: '/services/notarial-will/', phrases: ['צוואה נוטריונית', 'צוואה בפני נוטריון', 'צוואה'] },
  { href: '/services/affidavit/', phrases: ['תצהיר'] },
  { href: '/services/certified-copy/', phrases: ['העתק נאמן למקור', 'אישור העתק'] },
  { href: '/services/notarial-translation/', phrases: ['תרגום נוטריוני'] },
  { href: '/services/apostille/', phrases: ['אפוסטיל'] },
  { href: '/services/life-certificate/', phrases: ['תעודת חיים'] },
  { href: '/services/prenuptial-agreement/', phrases: ['הסכם ממון'] },
  { href: '/who-we-serve/hospital/', phrases: ['בית חולים', 'בית החולים'] },
  { href: '/who-we-serve/assisted-living/', phrases: ['דיור מוגן', 'הדיור המוגן', 'בית אבות'] },
  { href: '/who-we-serve/urgent/', phrases: ['סוף שבוע', 'שעות הערב'] },
  { href: '/knowledge/abroad/what-is-apostille/', phrases: ['אמנת האג'] },
  { href: '/knowledge/glossary/', phrases: ['אישור קונסולרי'] },
  { href: '/pricing/calculator/', phrases: ['מחשבון'] },
  { href: '/pricing/', phrases: ['התעריף הקבוע בתקנות', 'מחירון', 'שכר הנוטריון', 'שכר נוטריון'] },
  { href: '/knowledge/checklists/', phrases: ['מה להכין'] },
];

const HEB = '\\u0590-\\u05FF';
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const PHRASES = TARGETS.flatMap((t) => t.phrases.map((p) => ({ phrase: p, href: t.href }))).sort(
  (a, b) => b.phrase.length - a.phrase.length,
);

/**
 * Matches a phrase as a whole word, allowing the one- or two-letter Hebrew
 * prefixes (ו, ה, ב, ל, מ, ש, כ) that attach to it. Plural or suffixed forms
 * ("תצהירים") do not match, so a link never cuts a word in half.
 */
const PATTERN = new RegExp(
  `(^|[^${HEB}])([והבלמשכ]{0,2})(${PHRASES.map((p) => escape(p.phrase)).join('|')})(?![${HEB}])`,
  'g',
);

/** One per rendered page: remembers which targets are already linked. */
export class LinkBudget {
  private used = new Set<string>();
  constructor(currentPath: string) {
    this.used.add(currentPath);
  }
  take(href: string): boolean {
    if (this.used.has(href)) return false;
    this.used.add(href);
    return true;
  }
}

export function linkify(text: string, budget?: LinkBudget): ReactNode {
  if (!budget) return text;
  const out: ReactNode[] = [];
  let last = 0;
  PATTERN.lastIndex = 0;
  for (let m = PATTERN.exec(text); m; m = PATTERN.exec(text)) {
    const [, before = '', prefix = '', phrase = ''] = m;
    const target = PHRASES.find((p) => p.phrase === phrase);
    if (!target || !budget.take(target.href)) continue;
    const start = m.index + before.length + prefix.length;
    out.push(text.slice(last, start));
    out.push(
      <Link key={start} href={target.href}>
        {phrase}
      </Link>,
    );
    last = start + phrase.length;
  }
  if (last === 0) return text;
  out.push(text.slice(last));
  return out;
}
