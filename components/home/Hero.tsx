import { ORDER_LABEL } from '@/lib/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/ContactActions';
import { FEES, TARIFF_YEAR } from '@/content/pricing';
import { HeroStage } from './HeroStage';
import styles from './Hero.module.css';

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

const PLACES = ['בבית', 'בבית החולים', 'בדיור המוגן', 'במשרד'];

export function Hero() {
  return (
    <section className={styles.hero} data-tone="dark">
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

          <figure className={styles.visual}>
            <HeroStage />
            <figcaption className={styles.fee}>
              <span>אישור חתימה</span>
              <strong>{FEES.signatureFirst} ₪</strong>
              <small>לפני מע״מ, לפי תעריף {TARIFF_YEAR} של משרד המשפטים</small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
