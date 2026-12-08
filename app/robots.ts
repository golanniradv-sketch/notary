import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/siteConfig';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_NOINDEX === '1') {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: new URL('/sitemap.xml', SITE_CONFIG.url).toString(),
    host: SITE_CONFIG.url,
  };
}
