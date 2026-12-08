import { getArticlesByTopic, topicPath, type Topic } from '@/lib/content';
import { breadcrumbSchema, JsonLd, webPageSchema } from '@/lib/schema';
import { PageHero } from '@/components/PageHero';
import { ArticleCard, CardGrid } from '@/components/Cards';
import { CTASection } from '@/components/CTASection';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/article/parts';

export function TopicPage({ topic }: { topic: Topic }) {
  const path = topicPath(topic);
  const crumbs = [
    { label: 'ראשי', href: '/' },
    { label: 'מרכז ידע', href: '/knowledge/' },
    { label: topic.name, href: path },
  ];
  const articles = getArticlesByTopic(topic.slug);

  return (
    <>
      <JsonLd data={[webPageSchema({ title: topic.name, description: topic.blurb, path }), breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow="מרכז ידע" title={topic.name} lead={topic.blurb} />
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <Section>
        <CardGrid cols={3}>
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </CardGrid>
      </Section>
      <CTASection title="צריכים נוטריון?" text="התקשרו או שלחו וואטסאפ, ונגיע אליכם." source={`topic-footer:${topic.slug}`} />
    </>
  );
}
