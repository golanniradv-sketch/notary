'use client';

import { useEffect, useState } from 'react';
import { track } from '@/lib/analytics';
import Link from 'next/link';
import { WhatsAppIcon, PhoneIcon } from '@/components/ContactActions';
import { WHATSAPP_LABEL, telUrl, whatsappUrl } from '@/lib/siteConfig';
import styles from './StickyActions.module.css';

interface StickyActionsProps {
  /** Prefilled WhatsApp text for the current page. */
  message?: string;
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

/**
 * Floating WhatsApp action on wide screens and a three-up action bar on narrow
 * ones. Both are part of the design system rather than a bolted-on green
 * widget: white plate, accent hairline, brand shadow.
 */
export function StickyActions({ message }: StickyActionsProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.fab}
        data-visible={scrolled ? 'true' : 'false'}
        onClick={() => track('whatsapp_click', { source: 'sticky-fab' })}
      >
        <span className={styles.fabIcon}>
          <WhatsAppIcon />
        </span>
        <span className={styles.fabLabel}>{WHATSAPP_LABEL}</span>
      </a>

      <nav className={styles.bar} aria-label="פעולות מהירות">
        <a href={telUrl()} className={styles.barItem} data-primary="true"
          onClick={() => track('phone_click', { source: 'mobile-bar' })}>
          <PhoneIcon />
          חיוג
        </a>
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.barItem}
          onClick={() => track('whatsapp_click', { source: 'mobile-bar' })}
        >
          <WhatsAppIcon />
          וואטסאפ
        </a>
        <Link href="/contact/" className={styles.barItem} onClick={() => track('nav_cta_click', { label: 'mobile-bar-order' })}>
          <CalendarIcon />
          הזמנה
        </Link>
      </nav>
    </>
  );
}
