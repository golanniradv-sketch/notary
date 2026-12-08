import { audiencePath, getArticle, getService, servicePath, type Audience } from '@/lib/content';
import { LinkBudget, linkify } from '@/lib/internalLinks';
import { whatsappMessageFor } from '@/lib/siteConfig';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { ArticleCard, CardGrid, ServiceCard } from '@/components/Cards';
import { CTASection } from '@/components/CTASection';
import { CallButton, PhoneLink, WhatsAppButton } from '@/components/ContactActions';
import { Icon } from '@/components/Icon';
import { OrderSection } from '@/components/OrderSection';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';
import styles from './Pages.module.css';

export function AudiencePage({ audience }: { audience: Audience }) {
  const path = audiencePath(audience);
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'למי זה מתאים', href: '/who-we-serve/' },
    { label: audience.name, href: path },
  ];
  const message = whatsappMessageFor(audience.name);
  const links = new LinkBudget(path);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: audience.seoTitle, description: audience.description, path }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero eyebrow={audience.name} title={audience.h1}>
        <div className={styles.actions} style={{ marginBlockStart: 'var(--s-3)' }}>
          <CallButton tone="accent" size="lg" source={`audience:${audience.slug}`} />
          <WhatsAppButton tone="ghostLight" size="lg" message={message} source={`audience:${audience.slug}`} />
        </div>
      </PageHero>
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <div className={styles.intro}>
          <div className={styles.prose}>
            {audience.intro.map((p) => (
              <p key={p} className="lead">{linkify(p, links)}</p>
            ))}
          </div>
          <aside className={styles.introCard}>
            <Icon name={audience.icon} />
            <h2>מתאמים ביקור</h2>
            <p>התקשרו או שלחו וואטסאפ עם צילום המסמך. נבדוק זמינות ונחזור עם מחיר מלא.</p>
            <PhoneLink className={styles.phone} source={`audience-card:${audience.slug}`} />
          </aside>
        </div>
      </Section>

      <Section tone="sand" eyebrow="מה חשוב לדעת" title="כך זה עובד אצלנו">
        <div className={styles.points}>
          {audience.points.map((p) => (
            <div key={p.title} className={styles.point}>
              <h3>{p.title}</h3>
              <p>{linkify(p.text, links)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="שירותים נפוצים" title="מה בדרך כלל צריכים">
        <CardGrid cols={4}>
          {audience.services.map(getService).map((s) => (
            <ServiceCard key={s.slug} title={s.name} text={s.card} href={servicePath(s)}
              icon={<Icon name={s.icon} />} cta="לפרטים" />
          ))}
        </CardGrid>
      </Section>

      <Section tone="sand" eyebrow="ממרכז הידע" title="כדאי לקרוא">
        <CardGrid cols={3}>
          {audience.articles.map(getArticle).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </CardGrid>
      </Section>

      <OrderSection source={`audience-form:${audience.slug}`} />

      <CTASection title="יש שאלה?" text="כתבו לנו בוואטסאפ ונחזור אליכם בהקדם." message={message}
        source={`audience-footer:${audience.slug}`} />
    </>
  );
}
