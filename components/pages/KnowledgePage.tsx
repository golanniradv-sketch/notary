import Link from 'next/link';
import { articlePath, getArticlesByTopic, getTopics, topicPath } from '@/lib/content';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CardGrid, ServiceCard } from '@/components/Cards';
import { CTASection } from '@/components/CTASection';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';
import styles from './Pages.module.css';

export function KnowledgePage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'מרכז ידע', href: '/knowledge/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: 'מרכז ידע', description: 'מאמרים על שירותים נוטריוניים.', path: '/knowledge/' }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero eyebrow="מרכז ידע" title="כל מה שכדאי לדעת לפני שהנוטריון מגיע"
        lead="מדריכים קצרים וברורים על אישורי חתימה, ייפוי כוח, צוואות ומסמכים לחו״ל." />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <Section>
        <div className={styles.topics}>
          {getTopics().map((t) => (
            <section key={t.slug} className={styles.topic}>
              <h2><Link href={topicPath(t)}>{t.name}</Link></h2>
              <p>{t.blurb}</p>
              <ul className={styles.topicList}>
                {getArticlesByTopic(t.slug).map((a) => (
                  <li key={a.slug}><Link href={articlePath(a)}>{a.title}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>

      <Section tone="sand" title="עוד במרכז הידע">
        <CardGrid cols={3}>
          <ServiceCard title="שאלות נפוצות" text="תשובות קצרות על השירות, המחירים, המסמכים ומסמכים לחו״ל." href="/faq/" />
          <ServiceCard title="מילון מונחים" text="אפוסטיל, אישור קונסולרי, ייפוי כוח מתמשך ועוד, בשפה פשוטה." href="/knowledge/glossary/" />
          <ServiceCard title="רשימות מסמכים" text="מה להכין לפני הפגישה, לפי סוג השירות. אפשר להדפיס." href="/knowledge/checklists/" />
        </CardGrid>
      </Section>

      <CTASection title="יש שאלה שלא מצאתם עליה תשובה?" text="כתבו לנו בוואטסאפ." source="knowledge-footer" />
    </>
  );
}
