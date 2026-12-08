import type { IconName } from '@/lib/content';

/** Line icons for services and audiences. 24px grid, stroke drawn. */
const PATHS: Record<IconName, React.ReactNode> = {
  signature: (
    <>
      <path d="M3 17c2.5 0 3.5-6 5.5-6S9 17 11 17s2.5-3 4-3 1.5 3 3 3h3" />
      <path d="M3 21h18" />
    </>
  ),
  poa: (
    <>
      <path d="M8 3h8l4 4v14H4V3h4Z" />
      <path d="M8 11h8M8 15h5" />
      <path d="m15 18 1.5 1.5L20 16" />
    </>
  ),
  lpa: (
    <>
      <path d="M12 3 5 6v6c0 4.4 3 8.2 7 9 4-.8 7-4.6 7-9V6l-7-3Z" />
      <path d="M12 9.5a2 2 0 1 0 0 .01M8.8 15.5a3.4 3.4 0 0 1 6.4 0" />
    </>
  ),
  will: (
    <>
      <path d="M6 3h9l4 4v14H6V3Z" />
      <path d="M15 3v4h4M9 11h7M9 15h4" />
      <circle cx="16" cy="17.5" r="2" />
    </>
  ),
  affidavit: (
    <>
      <path d="M7 4h10v17H7z" />
      <path d="M10 8h4M10 12h4M10 16h2" />
      <path d="M4 7v10M20 7v10" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="1.5" />
      <path d="M16 8V4.5A1.5 1.5 0 0 0 14.5 3h-9A1.5 1.5 0 0 0 4 4.5v11A1.5 1.5 0 0 0 5.5 17H8" />
    </>
  ),
  translate: (
    <>
      <path d="M4 5h8M8 3v2M5.5 5c.8 3.3 3 6 6 7.5M10.5 5c-.7 3.5-3 6.5-6.5 8" />
      <path d="m13 21 4-9 4 9M14.5 18h5" />
    </>
  ),
  apostille: (
    <>
      <circle cx="12" cy="10" r="6" />
      <path d="m9.5 10 1.8 1.8L15 8.3" />
      <path d="m8.5 15-1.5 6 5-2.5 5 2.5-1.5-6" />
    </>
  ),
  life: (
    <>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      <path d="M7 12h2.5l1.5-2.5 2 4 1.5-1.5H17" />
    </>
  ),
  rings: (
    <>
      <circle cx="9" cy="14" r="5" />
      <circle cx="15" cy="14" r="5" />
      <path d="m10 5 2-2 2 2-2 2-2-2Z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </>
  ),
  hospital: (
    <>
      <path d="M4 21V7l8-4 8 4v14H4Z" />
      <path d="M12 9v6M9 12h6M10 21v-3h4v3" />
    </>
  ),
  building: (
    <>
      <path d="M5 21V4h10v17M15 9h4v12M3 21h18" />
      <path d="M8 8h1M11 8h1M8 12h1M11 12h1M8 16h1M11 16h1" />
    </>
  ),
  home: (
    <>
      <path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" />
      <path d="M9 21v-6h6v6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}
