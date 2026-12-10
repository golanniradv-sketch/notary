import Link from 'next/link';
import { articlePath, getArticle, getService, getTopic, servicePath, type Article } from '@/lib/content';
import { LinkBudget } from '@/lib/internalLinks';
import { whatsappMessageFor } from '@/lib/siteConfig';
import { articleSchema, breadcrumbSchema, faqSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { ArticleCard, CardGrid } from '@/components/Cards';
import { CTASection } from '@/components/CTASection';
import { CallButton, WhatsAppButton } from '@/components/ContactActions';
import { Section } from '@/components/ui/Section';
import {
  ArticleSection,
  articleStyles as s,
  Breadcrumbs,
  FaqList,
  LegalDisclaimer,
  plainText,
  UpdatedOn,
} from '@/components/article/parts';

export function ArticlePage({ article }: { article: Article }) {
  const path = articlePath(article);
  const topic = getTopic(article.topic);
  const service = getService(article.service);
  const related = article.related.map(getArticle);
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'מרכז ידע', href: '/knowledge/' },
    { label: topic.name, href: `/knowledge/${topic.slug}/` },
    { label: article.title, href: path },
  ];
  const message = whatsappMessageFor(article.title);
  const links = new LinkBudget(path);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: article.seoTitle, description: article.description, path }),
          articleSchema(article),
          breadcrumbSchema(crumbs),
          ...(article.faq?.length
            ? [faqSchema(article.faq.map((f) => ({ q: f.q, a: plainText(f.a) })))]
            : []),
        ]}
      />

      <div className="container">
        <Breadcrumbs crumbs={crumbs} />

        <div className={s.layout}>
          <article>
            <header className={s.header}>
              <span className={s.kicker}>{topic.name}</span>
              <h1 className={s.title}>{article.title}</h1>
              <div className={s.meta}>
                <UpdatedOn date={article.updatedAt} />
              </div>
            </header>

            <div className={s.body} style={{ marginBlockStart: 'var(--s-6)' }}>
              {article.sections.map((section, i) => (
                <ArticleSection key={`${section.heading ?? ''}-${i}`} section={section} links={links} />
              ))}

              {article.faq?.length ? <FaqList items={article.faq} links={links} /> : null}

              <section className={s.cta}>
                <h2 className={s.sectionHeading}>{service.name} – אנחנו מגיעים אליכם</h2>
                <p className={s.ctaText}>
                  נוטריון מוסמך מגיע לבית, לבית החולים, לדיור המוגן או למשרד. מחיר לפי התעריף, ידוע מראש.
                </p>
                <div className={s.ctaActions}>
                  <CallButton tone="accent" source={`article:${article.slug}`} />
                  <WhatsAppButton tone="ghostLight" message={message} source={`article:${article.slug}`} />
                </div>
              </section>

              <LegalDisclaimer />
            </div>
          </article>

          <aside className={s.aside}>
            <div className={s.asideCard}>
              <h2 className={s.asideTitle}>הזמינו נוטריון עד הבית</h2>
              <p className={s.asideText}>הגעה גם באותו יום, לפי זמינות.</p>
              <CallButton block tone="accent" source={`aside:${article.slug}`} />
              <WhatsAppButton block message={message} source={`aside:${article.slug}`} />
            </div>
            <div className={s.asideCard}>
              <h2 className={s.asideTitle}>השירות הקשור</h2>
              <Link href={servicePath(service)} className={s.asideTitle} style={{ color: 'var(--accent-dim)' }}>
                {service.name} ←
              </Link>
              <Link href="/pricing/" className={s.asideText}>מחירון 2026 ←</Link>
            </div>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <Section tone="sand" eyebrow="המשיכו לקרוא" title="מאמרים קשורים">
          <CardGrid cols={3}>
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </CardGrid>
        </Section>
      )}

      <CTASection
        title="צריכים נוטריון?"
        text="שלחו צילום של המסמך בוואטסאפ, ותקבלו מחיר מלא ומועד."
        message={message}
        source={`article-footer:${article.slug}`}
        secondary={{ label: service.name, href: servicePath(service) }}
      />
    </>
  );
}
