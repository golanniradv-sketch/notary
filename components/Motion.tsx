'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Site-wide depth and motion, added after load so content is never hidden
 * from crawlers or from visitors without JS:
 * - blocks inside <main> rise into place as they scroll into view;
 * - cards marked data-tilt lean toward the pointer in 3D.
 * Nothing runs with prefers-reduced-motion or on touch-only devices (tilt).
 */
export function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.getElementById('main');
    if (!root) return;

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>('section .container > *, [data-tilt]'),
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
    targets.forEach((el) => el.setAttribute('data-reveal', ''));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).setAttribute('data-reveal', 'in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    targets.forEach((el) => io.observe(el));

    const cleanups: Array<() => void> = [];
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      root.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        const move = (ev: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          el.style.setProperty('--tx', `${(-y * 8).toFixed(2)}deg`);
          el.style.setProperty('--ty', `${(x * 10).toFixed(2)}deg`);
          el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(0)}%`);
          el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(0)}%`);
        };
        const leave = () => {
          el.style.setProperty('--tx', '0deg');
          el.style.setProperty('--ty', '0deg');
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        });
      });
    }
    return () => {
      io.disconnect();
      cleanups.forEach((f) => f());
    };
  }, [path]);

  return null;
}
