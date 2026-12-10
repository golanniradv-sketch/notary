/**
 * Single place to change contact details, branding and analytics wiring.
 * Nothing else in the codebase should hard-code a phone number or address.
 *
 * Values in [square brackets] are placeholders that must be filled in before
 * launch. Search the repo for "[" + "להשלים" to find every one of them.
 */

export const SITE_CONFIG = {
  siteName: 'נוטריון עד הבית',
  tagline: 'הנוטריון מגיע אליכם',
  description:
    'נוטריון מוסמך שמגיע אליכם: אישור חתימה, ייפוי כוח, צוואה, תרגום ואפוסטיל, בבית, בבית החולים, בדיור המוגן או במשרד. מחיר לפי התעריף הקבוע בחוק.',

  /**
   * Production origin: canonical URLs, sitemap and structured data all build
   * on it, so it must be the address the site is actually served from.
   * Change it here if the site moves to its own domain.
   */
  url: 'https://israelnotaryexpress.netlify.app',
  locale: 'he_IL',
  lang: 'he',
  dir: 'rtl' as const,

  /** The notary's details. No personal name anywhere on the site (owner's rule). */
  notary: {
    licenseNumber: '[מספר רישיון נוטריון]',
    since: '[שנה]',
    languages: 'עברית ואנגלית',
    /** Whether the notary completed the Administrator General's LPA training. */
    lpaTrained: '[מוסמך לערוך ייפוי כוח מתמשך – לאשר או למחוק]',
  },

  /** Free-text service area, shown wherever the site says where we go. */
  serviceArea: 'גוש דן, השרון והשפלה',
  /** How quickly the office calls back, shown next to forms. */
  callbackMinutes: '[X]',
  /** Confirmed by owner 2026-12-10: every day, around the clock. */
  hours: 'א׳–ש׳, 24 שעות ביממה (24/7)',
  officeAddress: '[להשלים: כתובת המשרד]',
  paymentMethods: 'כל אמצעי התשלום: מזומן, כרטיס אשראי, העברה בנקאית ואפליקציות תשלום',

  /** Display form, used in every visible label. Confirmed by owner. */
  phone: '055-2625128',
  /** Dial form for tel: links. */
  phoneDial: '0552625128',
  /** International form for wa.me links. */
  whatsapp: '972552625128',

  /**
   * Public mailbox. Every email button on the site uses it, and contact-form
   * submissions are delivered to it. Set to null to switch email CTAs off.
   */
  email: 'israelnotaryexpress@gmail.com' as string | null, // confirmed by owner

  /** Analytics ids. Leave null until the real properties exist. */
  analytics: {
    ga4MeasurementId: null as string | null,
    gtmContainerId: null as string | null,
    googleSiteVerification: null as string | null,
  },

  /**
   * Contact form delivery. Until a provider is configured the form tells the
   * visitor the channel is not live yet instead of pretending to send.
   * See lib/formAdapter.ts.
   */
  form: {
    provider: 'resend' as 'resend' | 'webhook' | null,
  },
} as const;

export const WHATSAPP_LABEL = 'שלחו הודעה בוואטסאפ';
export const CALL_LABEL = `התקשרו: ${SITE_CONFIG.phone}`;
export const ORDER_LABEL = 'הזמינו נוטריון עכשיו';
export const EMAIL_LABEL = 'פנייה באימייל';
export const EMAIL_DISABLED_NOTE = 'שירות הפנייה באימייל יופעל בקרוב';

export const DEFAULT_WHATSAPP_MESSAGE =
  'שלום, הגעתי דרך אתר נוטריון עד הבית. אשמח לתאם הגעה של נוטריון.';

/** Builds a wa.me link with a correctly encoded prefilled message. */
export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telUrl(): string {
  return `tel:${SITE_CONFIG.phoneDial}`;
}

export function mailtoUrl(subject?: string): string | null {
  if (!SITE_CONFIG.email) return null;
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${SITE_CONFIG.email}${query}`;
}

export const isEmailEnabled = (): boolean => Boolean(SITE_CONFIG.email);

/** Page-aware WhatsApp copy, so the office knows what the visitor read. */
export function whatsappMessageFor(topic?: string): string {
  if (!topic) return DEFAULT_WHATSAPP_MESSAGE;
  return `שלום, הגעתי מהאתר (${topic}). אשמח לתאם הגעה של נוטריון.`;
}

/** A config value still holding a "[...]" placeholder is treated as not set and hidden. */
export const filled = (v: string | null | undefined): string | null =>
  v && !v.trim().startsWith('[') ? v : null;
