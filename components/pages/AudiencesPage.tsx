import { audiencePath, getAudiences } from '@/lib/content';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CardGrid, ServiceCard } from '@/components/Cards';
import { CTASection } from '@/components/CTASection';
import { Icon } from '@/components/Icon';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';

export function AudiencesPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'למי זה מתאים', href: '/who-we-serve/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: 'למי זה מתאים',
            description: 'לאן נוטריון עד הבית מגיע ולמי השירות מתאים.',
            path: '/who-we-serve/',
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        eyebrow="למי זה מתאים"
        title="הנוטריון מגיע לאן שאתם נמצאים"
        lead="בית פרטי, מחלקה בבית החולים, דיור מוגן, משרד – או כל מקום אחר בתיאום מראש."
      />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <CardGrid cols={3}>
          {getAudiences().map((a) => (
            <ServiceCard key={a.slug} title={a.name} text={a.card} href={audiencePath(a)}
              icon={<Icon name={a.icon} />} cta="לפרטים" />
          ))}
        </CardGrid>
      </Section>

      <CTASection title="צריכים נוטריון היום?" text="התקשרו או שלחו וואטסאפ, ונבדוק זמינות עוד היום." source="audiences-footer" />
    </>
  );
}
