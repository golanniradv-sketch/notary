import Link from 'next/link';
import type { ReactNode } from 'react';
import { articleExcerpt, articlePath, getTopic, type Article } from '@/lib/content';
import styles from './Cards.module.css';

export function CardGrid({ cols = 3, onDark, children }: { cols?: 2 | 3 | 4; onDark?: boolean; children: ReactNode }) {
  return (
    <div className={`${styles.grid} ${onDark ? styles.onDark : ''}`} data-cols={cols}>
      {children}
    </div>
  );
}

interface ServiceCardProps {
  title: string;
  text: string;
  href: string;
  icon?: ReactNode;
  /** At most one card per grid should be featured. */
  featured?: boolean;
  cta?: string;
}

export function ServiceCard({ title, text, href, icon, featured, cta = 'קראו עוד' }: ServiceCardProps) {
  return (
    <Link href={href} className={styles.service} data-tilt data-featured={featured ? 'true' : 'false'}>
      {icon && <span className={styles.serviceIcon}>{icon}</span>}
      <h3 className={styles.serviceTitle}>{title}</h3>
      <p className={styles.serviceText}>{text}</p>
      <span className={styles.serviceMore}>{cta} ←</span>
    </Link>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={articlePath(article)} className={styles.article} data-plain="true" data-tilt>
      <div className={styles.articleBody}>
        <span className={styles.articleKicker}>{getTopic(article.topic).name}</span>
        <h3 className={styles.articleTitle}>{article.title}</h3>
        <p className={styles.articleText}>{articleExcerpt(article)}</p>
      </div>
    </Link>
  );
}
