import { getServices } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { ContactForm } from '@/components/ContactForm';
import { CallButton, PhoneLink, WhatsAppButton } from '@/components/ContactActions';
import { Section } from '@/components/ui/Section';
import styles from './OrderSection.module.css';

interface OrderSectionProps {
  defaultService?: string;
  source: string;
  title?: string;
}

/** The booking block: short form on one side, direct channels on the other. */
export function OrderSection({ defaultService, source, title = 'צריכים נוטריון? אנחנו כבר בדרך.' }: OrderSectionProps) {
  const services = getServices().map((s) => s.name);

  return (
    <Section id="order" eyebrow="הזמנת נוטריון" title={title}
      lead={`השאירו פרטים ונחזור אליכם תוך ${SITE_CONFIG.callbackMinutes} דקות בשעות הפעילות.`}>
      <div className={styles.layout}>
        <div className={styles.formCard}>
          <ContactForm services={services} defaultService={defaultService} />
        </div>
        <aside className={styles.aside}>
          <h3 className={styles.asideTitle}>מעדיפים לדבר?</h3>
          <p className={styles.phone}>
            <PhoneLink source={source} />
          </p>
          <CallButton block tone="accent" size="lg" source={source} />
          <WhatsAppButton block size="lg" source={source} />
          <p className={styles.tip}>
            טיפ: שלחו בוואטסאפ צילום של המסמך. כך נבדוק מראש שהוא תקין, ותקבלו מחיר מדויק.
          </p>
          <p className={styles.hours}>שעות פעילות: {SITE_CONFIG.hours}</p>
        </aside>
      </div>
    </Section>
  );
}
