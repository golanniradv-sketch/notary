import type { MetadataRoute } from 'next';
import { getAllPaths } from '@/lib/routes';
import { SITE_CONFIG } from '@/lib/siteConfig';

/** Machine-readable sitemap covering every rendered page. */
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => new URL(p, SITE_CONFIG.url).toString();
  const lastModified = '2026-12-08';

  const priority = (p: string): number => {
    if (p === '/') return 1;
    if (p.startsWith('/services/') || p === '/pricing/' || p === '/contact/') return 0.9;
    if (p.startsWith('/areas/') && p !== '/areas/') return 0.8;
    if (p.startsWith('/who-we-serve/') || p.startsWith('/pricing/')) return 0.8;
    if (p.startsWith('/knowledge/') || p === '/faq/') return 0.7;
    if (['/privacy/', '/terms/', '/accessibility/'].includes(p)) return 0.2;
    return 0.5;
  };

  return getAllPaths().map((p) => ({
    url: abs(p),
    lastModified,
    changeFrequency: p === '/pricing/' ? ('yearly' as const) : ('monthly' as const),
    priority: priority(p),
  }));
}
