import type { Metadata, Viewport } from 'next';
import { Assistant, Rubik } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { StickyActions } from '@/components/StickyActions';
import { organizationSchema, websiteSchema, JsonLd } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/siteConfig';
import '@/styles/globals.css';

/**
 * Rubik for headings: rounded, friendly and very legible in Hebrew, which suits
 * a service whose audience is often older and often in a hurry. Assistant for
 * body text and UI: open and calm at reading sizes. Both are self-hosted by
 * next/font, so there is no render-blocking Google request.
 */
const display = Rubik({
  subsets: ['hebrew', 'latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-rubik',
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
  themeColor: '#0f2e38',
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
      </body>
    </html>
  );
}
