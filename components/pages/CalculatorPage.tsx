import { TARIFF_YEAR } from '@/content/pricing';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { Calculator } from '@/components/Calculator';
import { CTASection } from '@/components/CTASection';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';

export function CalculatorPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'מחירון', href: '/pricing/' },
    { label: 'מחשבון', href: '/pricing/calculator/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: `מחשבון שכר נוטריון ${TARIFF_YEAR}`, description: 'מחשבון שכר נוטריון לפי התעריף.', path: '/pricing/calculator/' }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        eyebrow="מחשבון"
        title={`מחשבון שכר נוטריון ${TARIFF_YEAR}`}
        lead="בחרו שירות, כמות, שעה ומקום, וקבלו סכום משוער כולל מע&quot;מ לפי התעריף הרשמי."
      />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <Section>
        <Calculator />
      </Section>
      <CTASection title="מתאים לכם?" text="התקשרו או שלחו וואטסאפ, ונקבע מועד." source="calculator-footer" />
    </>
  );
}
