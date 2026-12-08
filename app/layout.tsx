import type { Metadata, Viewport } from 'next';
import { Assistant, Frank_Ruhl_Libre } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { StickyActions } from '@/components/StickyActions';
import { Motion } from '@/components/Motion';
import { organizationSchema, websiteSchema, JsonLd } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/siteConfig';
import '@/styles/globals.css';

/**
 * Frank Ruhl Libre for headings: a classic Hebrew book face that gives the
 * official, documentary tone of a notary. Assistant for body text and UI:
 * open and calm at reading sizes. Both are self-hosted by next/font.
 */
const display = Frank_Ruhl_Libre({
  subsets: ['hebrew', 'latin'],
  weight: ['500', '700', '900'],
  display: 'swap',
  variable: '--font-frank',
  preload: true,
});

const body = Assistant({
  subsets: ['hebrew', 'latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
  variable: '--font-assistant',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.siteName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.siteName}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.siteName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.siteName,
    title: `${SITE_CONFIG.siteName} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.siteName,
    description: SITE_CONFIG.description,
  },
  // Previews (NEXT_PUBLIC_NOINDEX=1) must never be indexed.
  robots: process.env.NEXT_PUBLIC_NOINDEX === '1' ? { index: false, follow: false } : { index: true, follow: true },
  // Verification tokens are added once the real properties exist; none invented.
  ...(SITE_CONFIG.analytics.googleSiteVerification
    ? { verification: { google: SITE_CONFIG.analytics.googleSiteVerification } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: '#1b2230',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={SITE_CONFIG.lang} dir={SITE_CONFIG.dir} className={`${body.variable} ${display.variable}`}>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a className="skip-link" href="#main">
          דילוג לתוכן הראשי
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyActions />
        <Motion />
      </body>
    </html>
  );
}
