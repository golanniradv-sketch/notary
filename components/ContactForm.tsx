'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { track } from '@/lib/analytics';
import { validate, type ContactSubmission } from '@/lib/formAdapter';
import { SITE_CONFIG, whatsappUrl } from '@/lib/siteConfig';
import { buttonClass } from '@/components/ui/Button';
import { WhatsAppButton, CallButton } from '@/components/ContactActions';
import styles from './ContactForm.module.css';

const FIELD_LABEL: Record<string, string> = {
  name: 'שם מלא',
  phone: 'טלפון',
  email: 'אימייל',
  subject: 'סוג השירות',
  message: 'הערות',
  consent: 'הסכמה למדיניות הפרטיות',
};

type Status = 'idle' | 'submitting' | 'sent' | 'not_configured' | 'error';

const LOCATIONS = ['בית', 'בית חולים', 'דיור מוגן / בית אבות', 'משרד', 'אחר'];

interface ContactFormProps {
  /** Service names for the select, passed from the server so the content
      layer stays out of the client bundle. */
  services: string[];
  defaultService?: string;
}

export function ContactForm({ services, defaultService }: ContactFormProps) {
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [started, setStarted] = useState(false);

  const onFirstInput = () => {
    if (started) return;
    setStarted(true);
    track('form_start');
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const submission: ContactSubmission = {
      name: String(data.get('name') ?? ''),
      phone: String(data.get('phone') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('subject') ?? ''),
      signers: String(data.get('signers') ?? ''),
      location: String(data.get('location') ?? ''),
      city: String(data.get('city') ?? ''),
      preferredDate: String(data.get('preferredDate') ?? ''),
      preferredChannel: (data.get('preferredChannel') as ContactSubmission['preferredChannel']) ?? 'phone',
      message: String(data.get('message') ?? ''),
      consent: data.get('consent') === 'on',
    };

    const found = validate(submission);
    setErrors(found);
    if (found.length) return;

    setStatus('submitting');
    track('form_submit');

    // The live site is static (no server), so the details go out as a
    // prefilled WhatsApp message that the visitor only has to send.
    const lines = [
      'שלום, אשמח לתאם נוטריון עד הבית.',
      `שם: ${submission.name}`,
      `טלפון: ${submission.phone}`,
      submission.email && `אימייל: ${submission.email}`,
      `שירות: ${submission.subject}`,
      submission.signers && `מספר חותמים: ${submission.signers}`,
      submission.location && `מקום: ${submission.location}`,
      submission.city && `עיר: ${submission.city}`,
      submission.preferredDate && `מועד מועדף: ${submission.preferredDate}`,
      submission.message && `הערות: ${submission.message}`,
    ].filter(Boolean);
    window.open(whatsappUrl(lines.join('\n')), '_blank', 'noopener');
    setStatus('sent');
  }

  if (status === 'sent') {
    return (
      <div className={styles.result} role="status">
        <h2 className={styles.resultTitle}>נשאר רק ללחוץ "שליחה" בוואטסאפ</h2>
        <p>פתחנו לכם וואטסאפ עם כל הפרטים. לחצו שליחה, ונחזור אליכם בהקדם. אפשר לצרף צילום של המסמך. אם הוואטסאפ לא נפתח, לחצו על הכפתור, או התקשרו ל-{SITE_CONFIG.phone}.</p>
        <WhatsAppButton source="contact-success" />
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} onInput={onFirstInput} noValidate>
      {errors.length > 0 && (
        <div className={styles.errorBox} role="alert">
          <strong>יש להשלים את השדות הבאים:</strong>
          <ul>
            {errors.map((e) => (
              <li key={e}>{FIELD_LABEL[e] ?? e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name">שם מלא <span aria-hidden="true">*</span></label>
          <input id="name" name="name" type="text" autoComplete="name" required
            aria-invalid={errors.includes('name')} />
        </div>
        <div className={styles.field}>
          <label htmlFor="phone">טלפון <span aria-hidden="true">*</span></label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required
            placeholder="050-0000000" aria-invalid={errors.includes('phone')} />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="subject">סוג השירות <span aria-hidden="true">*</span></label>
          <select id="subject" name="subject" required defaultValue={defaultService ?? ''}
            aria-invalid={errors.includes('subject')}>
            <option value="" disabled>בחרו שירות</option>
            {services.map((name) => (
              <option key={name}>{name}</option>
            ))}
            <option value="לא בטוח/ה – אשמח להסבר">לא בטוח/ה – אשמח להסבר</option>
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="signers">מספר חותמים</label>
          <input id="signers" name="signers" type="number" min={1} max={50} inputMode="numeric" defaultValue={1} />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="location">מיקום</label>
          <select id="location" name="location" defaultValue="">
            <option value="">בחרו מיקום</option>
            {LOCATIONS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="city">עיר</label>
          <input id="city" name="city" type="text" autoComplete="address-level2" />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="preferredDate">מועד מבוקש</label>
          <input id="preferredDate" name="preferredDate" type="text" placeholder="לדוגמה: היום אחר הצהריים" />
        </div>
        <div className={styles.field}>
          <label htmlFor="email">אימייל</label>
          <input id="email" name="email" type="email" autoComplete="email"
            aria-invalid={errors.includes('email')} />
        </div>
      </div>

      <fieldset className={styles.fieldset}>
        <legend>דרך מועדפת לחזרה</legend>
        <div className={styles.radios}>
          {([
            ['phone', 'טלפון'],
            ['whatsapp', 'וואטסאפ'],
            ['email', 'אימייל'],
          ] as const).map(([value, label]) => (
            <label key={value} className={styles.radio}>
              <input type="radio" name="preferredChannel" value={value} defaultChecked={value === 'phone'} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.field}>
        <label htmlFor="message">הערות</label>
        <textarea id="message" name="message" rows={4}
          placeholder="לדוגמה: איזה מסמך, לאיזו מדינה, האם החותם מאושפז. צילום של המסמך אפשר לשלוח בוואטסאפ." />
      </div>

      <label className={styles.consent}>
        <input type="checkbox" name="consent" aria-invalid={errors.includes('consent')} />
        <span>
          קראתי ואני מסכים/ה ל<Link href="/privacy/">מדיניות הפרטיות</Link>.
        </span>
      </label>

      {status === 'not_configured' && (
        <div className={styles.noticeBox} role="alert">
          <strong>ערוץ הפנייה בטופס עדיין לא פעיל.</strong>
          <p>
            טרם חוברה כתובת אימייל לאתר, ולכן הטופס אינו שולח את הפרטים ואיננו רוצים להציג לכם
            אישור שגוי. הדרך המהירה ליצור קשר כרגע היא וואטסאפ או שיחה.
          </p>
          <div className={styles.noticeActions}>
            <WhatsAppButton
              tone="accent"
              source="contact-form-fallback"
              message="שלום, ניסיתי לשלוח פנייה דרך טופס האתר ואשמח לתאם הגעה של נוטריון."
            />
            <CallButton source="contact-form-fallback" />
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className={styles.errorBox} role="alert">
          <strong>אירעה תקלה בשליחה.</strong>
          <p>
            אפשר לנסות שוב, או לפנות ישירות ב<a href={whatsappUrl()}>וואטסאפ</a> או בטלפון{' '}
            <a href={`tel:${SITE_CONFIG.phoneDial}`} dir="ltr">{SITE_CONFIG.phone}</a>.
          </p>
        </div>
      )}

      <button type="submit" className={buttonClass({ tone: 'accent', size: 'lg' })} disabled={status === 'submitting'}>
        {status === 'submitting' ? 'שולח…' : 'שלחו – ונחזור אליכם'}
      </button>
    </form>
  );
}
