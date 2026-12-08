import { SITE_CONFIG } from '@/lib/siteConfig';

/**
 * Mark: a house outline holding a round notary stamp with a tick — "the
 * notary's stamp, at your home". Drawn as vector art so it stays crisp at any
 * size and works on light and dark surfaces.
 */

type Variant = 'dark' | 'light';

interface LogoProps {
  /** `dark` = for light backgrounds. `light` = for dark backgrounds. */
  variant?: Variant;
  /** Render the wordmark next to the mark. */
  withWordmark?: boolean;
  className?: string;
}

export function LogoMark({ variant = 'dark', className }: { variant?: Variant; className?: string }) {
  const line = variant === 'dark' ? 'var(--ink)' : 'var(--paper)';
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path
        d="M5 21 24 5l19 16M10 17v24a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V17"
        fill="none"
        stroke={line}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="29" r="8.5" fill="var(--accent)" />
      <circle cx="24" cy="29" r="6" fill="none" stroke="var(--ink)" strokeWidth="1.1" strokeDasharray="1.6 1.4" />
      <path d="m20.6 29.2 2.4 2.4 4.4-4.6" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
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
