/**
 * JSON-LD builders.
 *
 * Only schema that matches what the visitor actually sees is emitted: Notary
 * (a LocalBusiness) site-wide, FAQPage only where the questions are rendered
 * on that page, Article on knowledge articles, BreadcrumbList everywhere.
 */

import { CITIES } from '@/content/cities';
import { articlePath, type Article } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/siteConfig';

const abs = (path: string): string => new URL(path, SITE_CONFIG.url).toString();

export function JsonLd({ data }: { data: object[] }) {
  return (
    <script
      type="application/ld+json"
      // Content is generated from our own typed data, never from user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data.length === 1 ? data[0] : data) }}
    />
  );
}

export function organizationSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Notary',
    '@id': abs('/#organization'),
    name: SITE_CONFIG.siteName,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    telephone: `+${SITE_CONFIG.whatsapp}`,
    priceRange: '₪₪',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: CITIES.map((c) => ({ '@type': 'City', name: c.name })),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+${SITE_CONFIG.whatsapp}`,
        contactType: 'customer service',
        availableLanguage: ['he', 'en'],
      },
    ],
  };
}

export function websiteSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs('/#website'),
    url: SITE_CONFIG.url,
    name: SITE_CONFIG.siteName,
    inLanguage: 'he-IL',
    publisher: { '@id': abs('/#organization') },
  };
}

export interface Crumb {
  label: string;
  href: string;
}

export function breadcrumbSchema(crumbs: Crumb[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: abs(c.href),
    })),
  };
}

export function webPageSchema({ title, description, path }: { title: string; description: string; path: string }): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': abs(`${path}#webpage`),
    url: abs(path),
    name: title,
    description,
    inLanguage: 'he-IL',
    isPartOf: { '@id': abs('/#website') },
  };
}

export function articleSchema(article: Article): object {
  const path = articlePath(article);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': abs(`${path}#article`),
    headline: article.title,
    description: article.description,
    inLanguage: 'he-IL',
    mainEntityOfPage: { '@id': abs(`${path}#webpage`) },
    publisher: { '@id': abs('/#organization') },
    author: { '@id': abs('/#organization') },
    isAccessibleForFree: true,
    dateModified: article.updatedAt,
    about: [{ '@type': 'Thing', name: article.keyword }],
  };
}

/** Only call where the questions and answers are visibly rendered once. */
export function faqSchema(faq: { q: string; a: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
