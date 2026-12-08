'use client';

import { useMemo, useState } from 'react';
import { CALC_SERVICES, estimate, TARIFF_YEAR, type CalcService } from '@/content/pricing';
import { whatsappUrl } from '@/lib/siteConfig';
import { track } from '@/lib/analytics';
import { buttonClass } from '@/components/ui/Button';
import styles from './Calculator.module.css';

const ils = (n: number) =>
  `${n.toLocaleString('he-IL', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })} ₪`;

const DURATIONS = [
  { minutes: 0, label: 'במשרד (ללא יציאה)' },
  { minutes: 60, label: 'עד שעה' },
  { minutes: 90, label: 'עד שעה וחצי' },
  { minutes: 120, label: 'עד שעתיים' },
  { minutes: 150, label: 'עד שעתיים וחצי' },
  { minutes: 180, label: 'עד שלוש שעות' },
];

/**
 * Estimate of the notary fee for one act plus the visit. All figures come from
 * content/pricing.ts, so the yearly tariff update needs no change here.
 */
export function Calculator() {
  const [service, setService] = useState<CalcService>('signature');
  const [qty, setQty] = useState(1);
  const [minutes, setMinutes] = useState(60);
  const [afterHours, setAfterHours] = useState(false);
  const [foreign, setForeign] = useState(false);

  const meta = CALC_SERVICES.find((s) => s.id === service) ?? CALC_SERVICES[0]!;
  const safeQty = Math.min(Math.max(1, Math.floor(qty) || 1), meta.max);
  const result = useMemo(
    () => estimate({ service, qty: safeQty, afterHours, outsideMinutes: minutes, foreignLanguage: foreign }),
    [service, safeQty, afterHours, minutes, foreign],
  );

  const summary = `${meta.label}, ${meta.unit}: ${safeQty}, ${
    DURATIONS.find((d) => d.minutes === minutes)?.label ?? ''
  }${afterHours ? ', מחוץ לשעות' : ''}${foreign ? ', בשפה זרה' : ''}`;
  const message = `שלום, חישבתי באתר: ${summary}. סכום משוער ${ils(result.total)} כולל מע"מ. אשמח לתאם.`;

  return (
    <div className={styles.wrap}>
      <form className={styles.form} onSubmit={(e) => e.preventDefault()} aria-label="מחשבון שכר נוטריון">
        <div className={styles.field}>
          <label htmlFor="calc-service">שירות</label>
          <select id="calc-service" value={service} onChange={(e) => { setService(e.target.value as CalcService); setQty(1); }}>
            {CALC_SERVICES.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="calc-qty">{meta.unit}</label>
          <input id="calc-qty" type="number" inputMode="numeric" min={1} max={meta.max}
            step={service === 'translation' ? 50 : 1}
            value={qty} onChange={(e) => setQty(Number(e.target.value))} />
        </div>

        <div className={styles.field}>
          <label htmlFor="calc-place">משך היציאה (מהמשרד ועד החזרה, כולל נסיעה)</label>
          <select id="calc-place" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {DURATIONS.map((d) => (
              <option key={d.minutes} value={d.minutes}>{d.label}</option>
            ))}
          </select>
        </div>

        <fieldset className={styles.fieldset}>
          <legend>מתי</legend>
          <label className={styles.radio}>
            <input type="radio" name="calc-when" checked={!afterHours} onChange={() => setAfterHours(false)} />
            בשעות היום (08:00–19:00)
          </label>
          <label className={styles.radio}>
            <input type="radio" name="calc-when" checked={afterHours} onChange={() => setAfterHours(true)} />
            ערב, לילה או יום מנוחה
          </label>
        </fieldset>

        <label className={styles.radio}>
          <input type="checkbox" checked={foreign} onChange={(e) => setForeign(e.target.checked)} />
          האישור בשפה זרה שאינה אנגלית או ערבית (תוספת 104 ₪)
        </label>
      </form>

      <section className={styles.result} aria-live="polite" aria-labelledby="calc-result">
        <h2 id="calc-result" className={styles.resultTitle}>סכום משוער</h2>
        <span className={styles.total}>{ils(result.total)}</span>
        <span className={styles.totalNote}>כולל מע&quot;מ</span>
        <dl className={styles.lines}>
          <div><dt>שכר הפעולה{foreign ? ' (כולל תוספת שפה)' : ''}</dt><dd>{ils(result.act)}</dd></div>
          {result.surcharge > 0 && <div><dt>תוספת 50% מחוץ לשעות</dt><dd>{ils(result.surcharge)}</dd></div>}
          {result.outside > 0 && <div><dt>שירות מחוץ למשרד</dt><dd>{ils(result.outside)}</dd></div>}
          <div><dt>מע&quot;מ</dt><dd>{ils(result.vat)}</dd></div>
        </dl>
        <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer"
          className={buttonClass({ tone: 'accent', size: 'lg', block: true })}
          onClick={() => track('whatsapp_click', { source: 'calculator' })}>
          הזמינו בסכום הזה
        </a>
        <p className={styles.fine}>
          הערכה לפי תעריף {TARIFF_YEAR}, לפני הוצאות נסיעה, עותקים נוספים ואגרות חיצוניות (כמו אפוסטיל).
          המחיר הסופי יימסר לכם לפני ההגעה.
        </p>
      </section>
    </div>
  );
}
