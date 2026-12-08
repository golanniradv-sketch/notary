import { ORDER_LABEL } from '@/lib/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/ContactActions';
import { FEES, TARIFF_YEAR } from '@/content/pricing';
import styles from './Hero.module.css';

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

const PLACES = ['בבית', 'בבית החולים', 'בדיור המוגן', 'במשרד'];

/** Illustration: a house, a document and the notary's stamp. Pure SVG. */
function Illustration() {
  return (
    <svg viewBox="0 0 360 300" className={styles.art} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hero-wall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1f7a7a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#1f7a7a" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* house */}
      <path d="M40 140 180 36l140 104" fill="none" stroke="#a9c3c6" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 118v150h216V118" fill="url(#hero-wall)" stroke="#a9c3c6" strokeWidth="6" strokeLinejoin="round" />
      <rect x="236" y="62" width="26" height="44" rx="3" fill="#a9c3c6" opacity="0.6" />
      {/* document */}
      <g transform="rotate(-6 180 190)">
        <rect x="118" y="112" width="124" height="156" rx="8" fill="#ffffff" />
        <rect x="138" y="136" width="84" height="8" rx="4" fill="#d8ecea" />
        <rect x="138" y="154" width="70" height="8" rx="4" fill="#d8ecea" />
        <rect x="138" y="172" width="78" height="8" rx="4" fill="#d8ecea" />
        <path d="M138 240c10 0 13-18 21-18s3 18 12 18 8-9 14-9" fill="none" stroke="#0f2e38" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* stamp */}
      <g transform="translate(250 214)">
        <circle r="40" fill="#f08a5d" />
        <circle r="31" fill="none" stroke="#0f2e38" strokeWidth="2" strokeDasharray="4 3" />
        <path d="m-13 1 9 9 17-18" fill="none" stroke="#0f2e38" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>נוטריון מוסמך · מגיעים עד אליכם</span>

            <h1 className={styles.title}>
              <span>
                נוטריון <span className={styles.accent}>עד הבית</span>
              </span>
              <span className={styles.titleSub}>מגיעים אליכם, בכל מקום ובכל שעה</span>
            </h1>

            <p className={styles.text}>
              אישור חתימה, ייפוי כוח, צוואה, תרגום ואפוסטיל, בבית, בבית החולים, בדיור המוגן או
              במשרד. נוטריון מוסמך, מחיר לפי התעריף הקבוע בחוק, ובלי לצאת מהבית.
            </p>

            <div className={styles.actions}>
              <ButtonLink href="#order" tone="accent" size="lg">
                {ORDER_LABEL}
              </ButtonLink>
              <WhatsAppButton tone="ghostLight" size="lg" source="hero" />
            </div>

            <ul className={styles.checks}>
              {PLACES.map((p) => (
                <li key={p}>
                  <Check />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.visual}>
            <Illustration />
            <div className={styles.badge} data-pos="top">
              <strong>הגעה גם באותו יום</strong>
              <span>לפי זמינות</span>
            </div>
            <div className={styles.badge} data-pos="bottom">
              <strong>
                אישור חתימה: {FEES.signatureFirst} ₪
              </strong>
              <span>לפני מע״מ, תעריף {TARIFF_YEAR}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
