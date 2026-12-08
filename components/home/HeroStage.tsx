'use client';

import { useEffect, useRef } from 'react';
import styles from './HeroStage.module.css';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * The 3D hero scene: an ink house draws itself, the red wax seal is pressed
 * into it from above, and a scribe's quill hovers where the last stroke ends.
 * The whole rig tilts toward the pointer. Pure CSS 3D plus a few lines of JS;
 * with reduced motion it renders the finished scene, still.
 */
export function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--ry', `${Math.max(-1, Math.min(1, x)) * 16}deg`);
        el.style.setProperty('--rx', `${Math.max(-1, Math.min(1, y)) * -12}deg`);
      });
    };
    const onLeave = () => {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className={styles.stage} ref={stage} aria-hidden="true">
      <div className={styles.rig}>
        <div className={styles.floor} />
        <svg className={styles.house} viewBox="0 0 200 200" fill="none">
          <path pathLength={1} style={{ ['--d' as string]: '0s' }} d="M10 92 100 16l86 72" />
          <path pathLength={1} style={{ ['--d' as string]: '.35s' }} d="M30 80v104h140" />
          <path pathLength={1} style={{ ['--d' as string]: '.6s' }} d="M150 50V30h14v30" />
          <path pathLength={1} style={{ ['--d' as string]: '.8s' }} data-last d="M170 184V96" />
          <path className={styles.eave} pathLength={1} style={{ ['--d' as string]: '.2s' }} d="M24 92 100 28l74 62" />
        </svg>
        <div className={styles.shadow} />
        <div className={styles.seal}>
          {[0, 1, 2, 3, 4].map((i) => (
            <img key={i} src={`${BASE}/seal-lg.webp`} alt="" className={styles.edge} style={{ ['--i' as string]: i }} width={520} height={520} />
          ))}
          <img src={`${BASE}/seal-lg.webp`} alt="" className={styles.face} width={520} height={520} />
          <span className={styles.shine} />
        </div>
        <img src={`${BASE}/quill.svg`} alt="" className={styles.quill} width={52} height={80} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={styles.mote} style={{ ['--m' as string]: i }} />
        ))}
      </div>
    </div>
  );
}
