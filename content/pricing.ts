/**
 * 2026 notary tariff, before VAT, per the notice in Kovetz HaTakanot 12158
 * (29.12.2025). The binding source is the Ministry of Justice page linked in
 * TARIFF_SOURCE: check every figure against it before launch, and again each
 * January when the tariff is updated.
 *
 * The price table, the calculator and the copy on service pages all read from
 * here or quote these same numbers, so a yearly update starts in this file.
 */

export const TARIFF_YEAR = 2026;
export const VAT_RATE = 0.18;
/** Surcharge on the act's fee between 19:00 and 08:00 and on rest days. */
export const AFTER_HOURS_SURCHARGE = 0.5;

export const TARIFF_SOURCE = {
  label: 'משרד המשפטים: שכר שירותי נוטריון',
  url: 'https://www.gov.il/he/pages/wages_of_services_1',
};

export const FEES = {
  signatureFirst: 197,
  signatureExtra: 77,
  copyFirstPage: 77,
  copyExtraPage: 13,
  translationFirst100: 251,
  translationPer100UpTo1000: 197,
  translationPer100Above1000: 99,
  willFirst: 293,
  willExtra: 147,
  affidavitFirst: 200,
  affidavitExtra: 80,
  lifeCertificate: 197,
  prenup: 446,
  outsideFirstHour: 645,
  outsideExtraHalfHour: 197,
  /** Certificate written in a foreign language other than English or Arabic. */
  foreignLanguage: 104,
  /** Additional certified copies issued at the same sitting. */
  signatureExtraCopy: 77,
  copyExtraCopyFirstPage: 27,
  copyExtraCopyPerPage: 13,
  translationExtraCopy: 77,
  willExtraCertificate: 88,
  affidavitExtraCopy: 77,
  prenupExtraCertificate: 74,
} as const;

export const withVat = (n: number): number => Math.round(n * (1 + VAT_RATE) * 100) / 100;

export const PRICE_ROWS: { label: string; fee: number }[] = [
  { label: 'אישור חתימה, חותם ראשון', fee: FEES.signatureFirst },
  { label: 'אישור חתימה, כל חותם נוסף', fee: FEES.signatureExtra },
  { label: 'אישור העתק, עמוד ראשון', fee: FEES.copyFirstPage },
  { label: 'אישור העתק, כל עמוד נוסף', fee: FEES.copyExtraPage },
  { label: 'אישור תרגום, 100 המילים הראשונות', fee: FEES.translationFirst100 },
  { label: 'אישור תרגום, כל 100 מילים נוספות עד 1,000', fee: FEES.translationPer100UpTo1000 },
  { label: 'אישור תרגום, כל 100 מילים מעל 1,000', fee: FEES.translationPer100Above1000 },
  { label: 'צוואה בפני נוטריון, מצווה ראשון', fee: FEES.willFirst },
  { label: 'צוואה בפני נוטריון, כל מצווה נוסף', fee: FEES.willExtra },
  { label: 'תצהיר, מצהיר ראשון', fee: FEES.affidavitFirst },
  { label: 'תצהיר, כל מצהיר נוסף', fee: FEES.affidavitExtra },
  { label: 'תעודת חיים', fee: FEES.lifeCertificate },
  { label: 'אישור הסכם ממון', fee: FEES.prenup },
  { label: 'שירות מחוץ למשרד, שעה ראשונה או חלק ממנה', fee: FEES.outsideFirstHour },
  { label: 'שירות מחוץ למשרד, כל חצי שעה נוספת או חלק ממנה', fee: FEES.outsideExtraHalfHour },
  { label: 'תוספת לאישור בשפה זרה שאינה אנגלית או ערבית', fee: FEES.foreignLanguage },
];

/** Extra certified copies at the same sitting. Shown as a second table. */
export const COPY_ROWS: { label: string; fee: number }[] = [
  { label: 'אישור חתימה, כל עותק מאושר נוסף', fee: FEES.signatureExtraCopy },
  { label: 'אישור העתק, עותק נוסף – עמוד ראשון', fee: FEES.copyExtraCopyFirstPage },
  { label: 'אישור העתק, עותק נוסף – כל עמוד נוסף', fee: FEES.copyExtraCopyPerPage },
  { label: 'אישור תרגום, כל עותק מאושר נוסף', fee: FEES.translationExtraCopy },
  { label: 'צוואה, אישור נוסף לאותה צוואה', fee: FEES.willExtraCertificate },
  { label: 'תצהיר, אישור נוסף לאותו תצהיר', fee: FEES.affidavitExtraCopy },
  { label: 'הסכם ממון, אימות נוסף של אותו הסכם', fee: FEES.prenupExtraCertificate },
];

/* ------------------------------------------------------------ calculator */

export type CalcService = 'signature' | 'copy' | 'translation' | 'will' | 'affidavit' | 'life' | 'prenup';

export const CALC_SERVICES: { id: CalcService; label: string; unit: string; max: number }[] = [
  { id: 'signature', label: 'אישור חתימה', unit: 'מספר חותמים', max: 20 },
  { id: 'will', label: 'צוואה בפני נוטריון', unit: 'מספר מצווים', max: 4 },
  { id: 'affidavit', label: 'תצהיר', unit: 'מספר מצהירים', max: 20 },
  { id: 'copy', label: 'אישור העתק נאמן למקור', unit: 'מספר עמודים', max: 200 },
  { id: 'translation', label: 'אישור תרגום', unit: 'מספר מילים', max: 20000 },
  { id: 'life', label: 'תעודת חיים', unit: 'מספר אנשים', max: 10 },
  { id: 'prenup', label: 'אישור הסכם ממון', unit: 'מספר הסכמים', max: 3 },
];

/** Fee for the notarial act itself, before surcharges and VAT. */
export function actFee(service: CalcService, qty: number): number {
  const n = Math.max(1, Math.floor(qty));
  switch (service) {
    case 'signature':
      return FEES.signatureFirst + (n - 1) * FEES.signatureExtra;
    case 'will':
      return FEES.willFirst + (n - 1) * FEES.willExtra;
    case 'affidavit':
      return FEES.affidavitFirst + (n - 1) * FEES.affidavitExtra;
    case 'copy':
      return FEES.copyFirstPage + (n - 1) * FEES.copyExtraPage;
    case 'life':
      return n * FEES.lifeCertificate;
    case 'prenup':
      return n * FEES.prenup;
    case 'translation': {
      // Charged per 100 words or part of them.
      const blocks = Math.ceil(n / 100);
      const upTo1000 = Math.min(blocks, 10) - 1;
      const above = Math.max(blocks - 10, 0);
      return FEES.translationFirst100 + upTo1000 * FEES.translationPer100UpTo1000 + above * FEES.translationPer100Above1000;
    }
  }
}

/**
 * Out-of-office fee. Time runs from leaving the office until returning,
 * travel included; travel expenses are charged on top and are not modelled.
 */
export function outsideFee(minutes: number): number {
  if (minutes <= 0) return 0;
  const extraHalfHours = Math.max(0, Math.ceil((minutes - 60) / 30));
  return FEES.outsideFirstHour + extraHalfHours * FEES.outsideExtraHalfHour;
}

export interface Estimate {
  act: number;
  surcharge: number;
  outside: number;
  net: number;
  vat: number;
  total: number;
}

export function estimate(opts: {
  service: CalcService;
  qty: number;
  afterHours: boolean;
  outsideMinutes: number;
  /** Certificate in a foreign language other than English or Arabic. */
  foreignLanguage?: boolean;
}): Estimate {
  const act = actFee(opts.service, opts.qty) + (opts.foreignLanguage ? FEES.foreignLanguage : 0);
  // The surcharge applies to the act's fee, not to the out-of-office fee.
  const surcharge = opts.afterHours ? act * AFTER_HOURS_SURCHARGE : 0;
  const outside = outsideFee(opts.outsideMinutes);
  const net = act + surcharge + outside;
  const vat = Math.round(net * VAT_RATE * 100) / 100;
  return { act, surcharge, outside, net, vat, total: Math.round((net + vat) * 100) / 100 };
}
