import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { articlePath, audiencePath, servicePath, topicPath } from '@/lib/content';
import { getAllRouteParams, resolveRoute, STATIC_ROUTES, type Route } from '@/lib/routes';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { ServicePage } from '@/components/pages/ServicePage';
import { AudiencesPage } from '@/components/pages/AudiencesPage';
import { AudiencePage } from '@/components/pages/AudiencePage';
import { PricingPage } from '@/components/pages/PricingPage';
import { CalculatorPage } from '@/components/pages/CalculatorPage';
import { HowItWorksPage } from '@/components/pages/HowItWorksPage';
import { AreasPage } from '@/components/pages/AreasPage';
import { CityPage, cityDescription, cityTitle } from '@/components/pages/CityPage';
import { cityPath } from '@/content/cities';
import { KnowledgePage } from '@/components/pages/KnowledgePage';
import { TopicPage } from '@/components/pages/TopicPage';
import { ArticlePage } from '@/components/pages/ArticlePage';
import { GlossaryPage } from '@/components/pages/GlossaryPage';
import { ChecklistsPage } from '@/components/pages/ChecklistsPage';
import { FaqPage } from '@/components/pages/FaqPage';
import { AboutPage } from '@/components/pages/AboutPage';
import { ContactPage } from '@/components/pages/ContactPage';
import { LegalPage } from '@/components/pages/LegalPage';

/** Every URL except "/" is rendered here; lib/routes.ts owns the inventory. */

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllRouteParams();
}

type Params = { path: string[] };

function meta(route: Route, url: string): { title: string; description: string; absolute: boolean } {
  switch (route.kind) {
    case 'service':
      return { title: route.service.seoTitle, description: route.service.description, absolute: false };
    case 'audience':
      return { title: route.audience.seoTitle, description: route.audience.description, absolute: false };
    case 'article':
      return { title: route.article.seoTitle, description: route.article.description, absolute: false };
    case 'city':
      return { title: cityTitle(route.city), description: cityDescription(route.city), absolute: true };
    case 'topic':
      return { title: route.topic.name, description: route.topic.blurb, absolute: false };
    default: {
      const entry = STATIC_ROUTES.find((r) => r.path === url);
      return {
        title: entry?.title ?? SITE_CONFIG.siteName,
        description: entry?.description ?? SITE_CONFIG.description,
        absolute: false,
      };
    }
  }
}

function canonicalFor(route: Route, fallback: string): string {
  switch (route.kind) {
    case 'service':
      return servicePath(route.service);
    case 'audience':
      return audiencePath(route.audience);
    case 'article':
      return articlePath(route.article);
    case 'city':
      return cityPath(route.city);
    case 'topic':
      return topicPath(route.topic);
    default:
      return fallback;
  }
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { path } = await params;
  const route = resolveRoute(path);
  if (!route) return { title: 'העמוד לא נמצא' };

  const url = canonicalFor(route, `/${path.map((s) => decodeURIComponent(s)).join('/')}/`);
  const { title, description, absolute } = meta(route, url);

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: route.kind === 'article' ? 'article' : 'website',
      title,
      description,
      url,
    },
    twitter: { card: 'summary', title, description },
  };
}

export default async function CatchAllPage({ params }: { params: Promise<Params> }) {
  const { path } = await params;
  const route = resolveRoute(path);
  if (!route) notFound();

  switch (route.kind) {
    case 'services':
      return <ServicesPage />;
    case 'service':
      return <ServicePage service={route.service} />;
    case 'audiences':
      return <AudiencesPage />;
    case 'audience':
      return <AudiencePage audience={route.audience} />;
    case 'pricing':
      return <PricingPage />;
    case 'calculator':
      return <CalculatorPage />;
    case 'how-it-works':
      return <HowItWorksPage />;
    case 'areas':
      return <AreasPage />;
    case 'city':
      return <CityPage city={route.city} />;
    case 'knowledge':
      return <KnowledgePage />;
    case 'topic':
      return <TopicPage topic={route.topic} />;
    case 'article':
      return <ArticlePage article={route.article} />;
    case 'glossary':
      return <GlossaryPage />;
    case 'checklists':
      return <ChecklistsPage />;
    case 'faq':
      return <FaqPage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'legal':
      return <LegalPage page={route.page} />;
  }
}
