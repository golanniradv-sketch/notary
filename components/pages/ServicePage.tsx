import Link from 'next/link';
import {
  audiencePath,
  getArticle,
  getAudiences,
  getServices,
  servicePath,
  type Service,
} from '@/lib/content';
import { LinkBudget, linkify } from '@/lib/internalLinks';
import { whatsappMessageFor } from '@/lib/siteConfig';
import { breadcrumbSchema, faqSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { ArticleCard, CardGrid } from '@/components/Cards';
import { CTASection } from '@/components/CTASection';
import { CallButton, WhatsAppButton } from '@/components/ContactActions';
import { Icon } from '@/components/Icon';
import { OrderSection } from '@/components/OrderSection';
import { Section } from '@/components/ui/Section';
import { ArticleSection, articleStyles as s, Breadcrumbs, FaqList, LegalDisclaimer } from '@/components/article/parts';

export function ServicePage({ service }: { service: Service }) {
  const path = servicePath(service);
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'שירותים', href: '/services/' },
    { label: service.name, href: path },
  ];
  const articles = service.articles.map(getArticle);
  const audiences = getAudiences().filter((a) => a.services.includes(service.slug));
  const others = getServices().filter((x) => x.slug !== service.slug).slice(0, 6);
  const message = whatsappMessageFor(service.name);
  const links = new LinkBudget(path);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: service.seoTitle, description: service.description, path }),
          breadcrumbSchema(crumbs),
          ...(service.faq.length ? [faqSchema(service.faq)] : []),
        ]}
      />

      <div className="container">
        <Breadcrumbs crumbs={crumbs} />

        <div className={s.layout}>
          <article>
            <header className={s.header}>
              <span className={s.kicker}>שירות נוטריוני עד הבית</span>
              <h1 className={s.title}>{service.h1}</h1>
            </header>

            <div className={s.body} style={{ marginBlockStart: 'var(--s-6)' }}>
              <section>
                {service.intro.map((p) => (
                  <p key={p}>{linkify(p, links)}</p>
                ))}
              </section>

              {(service.forWhom || service.bring) && (
                <div className={s.facts}>
                  {service.forWhom && (
                    <section className={s.fact}>
                      <h2>למי זה מתאים</h2>
                      <ul className={s.bullets}>
                        {service.forWhom.map((x) => (
                          <li key={x}>{linkify(x, links)}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {service.bring && (
                    <section className={s.fact}>
                      <h2>מה מביאים</h2>
                      <ul className={s.bullets}>
                        {service.bring.map((x) => (
                          <li key={x}>{linkify(x, links)}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              )}

              {service.extra?.map((section, i) => (
                <ArticleSection key={i} section={section} links={links} />
              ))}

              {service.steps && (
                <section>
                  <h2 className={s.sectionHeading}>איך זה עובד</h2>
                  <ol className={s.bullets} data-ordered="true">
                    {service.steps.map((x) => (
                      <li key={x}>{linkify(x, links)}</li>
                    ))}
                  </ol>
                </section>
              )}

              {service.price && (
                <section className={s.price}>
                  <h2 className={s.sectionHeading} style={{ marginBlockEnd: 0 }}>מחיר 2026</h2>
                  <ul>
                    {service.price.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>
                    המחיר קבוע בתקנות ושווה אצל כל הנוטריונים. מחוץ לשעות 08:00–19:00 ובימי מנוחה
                    התעריף של הפעולה עולה ב-50%. לפני ההגעה תקבלו מחיר מלא כולל מע&quot;מ.
                  </p>
                  <div className={s.priceLinks}>
                    <Link href="/pricing/calculator/">חשבו את המחיר במחשבון ←</Link>
                    <Link href="/pricing/">למחירון המלא ←</Link>
                  </div>
                </section>
              )}

              {service.note && (
                <aside className={s.note}>
                  <h2>{service.note.title}</h2>
                  <p>{linkify(service.note.text, links)}</p>
                </aside>
              )}

              <FaqList items={service.faq} title="שאלות קצרות" links={links} />

              <section className={s.cta}>
                <h2 className={s.sectionHeading}>צריכים {service.name}? אנחנו מגיעים אליכם.</h2>
                <p className={s.ctaText}>
                  שלחו צילום של המסמך בוואטסאפ, או התקשרו. תקבלו מחיר מלא ומועד, והנוטריון יגיע
                  לבית, לבית החולים, לדיור המוגן או למשרד.
                </p>
                <div className={s.ctaActions}>
                  <CallButton tone="accent" source={`service:${service.slug}`} />
                  <WhatsAppButton tone="ghostLight" message={message} source={`service:${service.slug}`} />
                </div>
              </section>

              <LegalDisclaimer />
            </div>
          </article>

          <aside className={s.aside}>
            <div className={s.asideCard}>
              <h2 className={s.asideTitle}>הזמנת נוטריון</h2>
              <p className={s.asideText}>הגעה עד הבית, גם באותו יום לפי זמינות.</p>
              <CallButton block tone="accent" source={`aside:${service.slug}`} />
              <WhatsAppButton block message={message} source={`aside:${service.slug}`} />
            </div>

            {audiences.length > 0 && (
              <div className={s.asideCard}>
                <h2 className={s.asideTitle}>לאן אנחנו מגיעים</h2>
                <div className={s.links}>
                  {audiences.map((a) => (
                    <Link key={a.slug} href={audiencePath(a)}>
                      {a.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className={s.asideCard}>
              <h2 className={s.asideTitle}>שירותים נוספים</h2>
              <div className={s.links}>
                {others.map((o) => (
                  <Link key={o.slug} href={servicePath(o)}>
                    <Icon name={o.icon} className="btn-icon" /> {o.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {articles.length > 0 && (
        <Section tone="sand" eyebrow="ממרכז הידע" title="כדאי לקרוא לפני הפגישה">
          <CardGrid cols={3}>
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </CardGrid>
        </Section>
      )}

      <OrderSection defaultService={service.name} source={`service-form:${service.slug}`} />

      <CTASection
        title="יש שאלה לפני שמזמינים?"
        text="כתבו לנו בוואטסאפ, ונגיד לכם בדיוק מה צריך ומה המחיר."
        message={message}
        source={`service-footer:${service.slug}`}
      />
    </>
  );
}
