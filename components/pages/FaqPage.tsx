import { getFaqGroups } from '@/lib/content';
import { breadcrumbSchema, faqSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs, FaqList } from '@/components/article/parts';
import styles from './Pages.module.css';

export function FaqPage() {
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'שאלות נפוצות', href: '/faq/' },
  ];
  const groups = getFaqGroups();

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ title: 'שאלות נפוצות', description: 'שאלות נפוצות על נוטריון עד הבית.', path: '/faq/' }),
          breadcrumbSchema(crumbs),
          faqSchema(groups.flatMap((g) => g.items)),
        ]}
      />
      <PageHero eyebrow="שאלות נפוצות" title="שאלות ותשובות על נוטריון עד הבית"
        lead="תשובות קצרות, עם קישור להסבר המלא." />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <Section>
        <nav aria-label="קבוצות שאלות" style={{ marginBlockEnd: 'var(--s-7)' }}>
          <ul className={styles.chips}>
            {groups.map((g) => (
              <li key={g.id} style={{ padding: 0, border: 0 }}><a href={`#${g.id}`}>{g.title}</a></li>
            ))}
          </ul>
        </nav>
        <div style={{ display: 'grid', gap: 'var(--s-8)', maxInlineSize: '52rem' }}>
          {groups.map((g) => (
            <div key={g.id} id={g.id} style={{ scrollMarginBlockStart: 'calc(var(--header-h) + 1rem)' }}>
              <FaqList items={g.items} title={g.title} id={`faq-${g.id}`} />
            </div>
          ))}
        </div>
      </Section>
      <CTASection title="לא מצאתם תשובה?" text="כתבו לנו בוואטסאפ, ונענה בהקדם." source="faq-footer" />
    </>
  );
}
