import { getServices, servicePath } from '@/lib/content';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CardGrid, ServiceCard } from '@/components/Cards';
import { CTASection } from '@/components/CTASection';
import { Icon } from '@/components/Icon';
import { OrderSection } from '@/components/OrderSection';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';

export function ServicesPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'שירותים', href: '/services/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: 'השירותים שלנו',
            description: 'כל השירותים הנוטריוניים עד הבית.',
            path: '/services/',
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        eyebrow="שירותים"
        title="כל השירותים הנוטריוניים – עד הבית"
        lead="אישור חתימה, ייפוי כוח, צוואה, תרגום ואפוסטיל, בבית, בבית החולים, בדיור המוגן או במשרד. מחיר לפי התעריף הקבוע בחוק."
      />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <CardGrid cols={3}>
          {getServices().map((s) => (
            <ServiceCard
              key={s.slug}
              title={s.name}
              text={s.card}
              href={servicePath(s)}
              icon={<Icon name={s.icon} />}
              cta="לפרטים"
            />
          ))}
        </CardGrid>
      </Section>

      <OrderSection source="services-hub" />

      <CTASection
        title="לא בטוחים איזה אישור צריך?"
        text="שלחו לנו את הדרישה שקיבלתם, ונגיד לכם בדיוק מה צריך לעשות."
        source="services-footer"
        secondary={{ label: 'מסמכים לחו"ל', href: '/services/documents-abroad/' }}
      />
    </>
  );
}
