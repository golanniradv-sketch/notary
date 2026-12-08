import type { Metadata } from 'next';
import { getServices, servicePath } from '@/lib/content';
import { CardGrid, ServiceCard } from '@/components/Cards';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/Icon';
import { PageHero } from '@/components/PageHero';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'העמוד שחיפשתם לא נמצא',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="שגיאה 404" title="העמוד שחיפשתם לא נמצא"
        lead="ייתכן שהכתובת השתנתה או שהוקלדה בטעות. אפשר להתחיל מאחד השירותים." />
      <Section>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-3)', marginBlockEnd: 'var(--s-7)' }}>
          <ButtonLink href="/" tone="accent">חזרה לעמוד הבית</ButtonLink>
          <ButtonLink href="/contact/" tone="outline">הזמנת נוטריון</ButtonLink>
        </div>
        <CardGrid cols={4}>
          {getServices().slice(0, 8).map((s) => (
            <ServiceCard key={s.slug} title={s.name} text={s.card} href={servicePath(s)} icon={<Icon name={s.icon} />} cta="לפרטים" />
          ))}
        </CardGrid>
      </Section>
    </>
  );
}
