import { SITE_CONFIG } from '@/lib/siteConfig';

/**
 * Mark: a red wax notary seal inside a house drawn in ink, with a scribe's
 * quill still finishing the last stroke. Served as a static SVG (the seal is
 * an embedded raster), with a white-line version for dark surfaces.
 */

type Variant = 'dark' | 'light';

interface LogoProps {
  /** `dark` = for light backgrounds. `light` = for dark backgrounds. */
  variant?: Variant;
  /** Render the wordmark next to the mark. */
  withWordmark?: boolean;
  className?: string;
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function LogoMark({ variant = 'dark', className }: { variant?: Variant; className?: string }) {
  const src = `${BASE}/${variant === 'dark' ? 'logo.svg' : 'logo-light.svg'}`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className={className} width={240} height={214} />;
}

export function Logo({ variant = 'dark', withWordmark = true, className }: LogoProps) {
  const primary = variant === 'dark' ? 'var(--ink)' : 'var(--paper)';
  const accent = variant === 'dark' ? 'var(--accent-dim)' : 'var(--accent)';
  const secondary = variant === 'dark' ? 'var(--text-muted)' : 'var(--text-on-dark-muted)';

  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
      <LogoMark variant={variant} className="logo-mark" />
      {withWordmark && (
        <span style={{ display: 'grid', lineHeight: 1.1 }} aria-hidden="true">
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.01em' }}>
            <span style={{ color: primary }}>נוטריון </span>
            <span style={{ color: accent }}>עד הבית</span>
          </span>
          <span style={{ color: secondary, fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.01em' }}>
            {SITE_CONFIG.tagline}
          </span>
        </span>
      )}
      <span className="visually-hidden">{SITE_CONFIG.siteName}</span>
    </span>
  );
}
