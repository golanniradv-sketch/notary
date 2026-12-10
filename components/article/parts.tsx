import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Block, ContentSection, FaqGroup } from '@/lib/content';
import type { Crumb } from '@/lib/schema';
import { linkify, type LinkBudget } from '@/lib/internalLinks';
import styles from './Article.module.css';

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className={styles.crumbs} aria-label="מיקום באתר">
      <ol className={styles.crumbsList}>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.href}>
              {last ? (
                <span aria-current="page">{c.label}</span>
              ) : (
                <>
                  <Link href={c.href}>{c.label}</Link>
                  <span className={styles.sep} aria-hidden="true">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** The short, page-specific answer. Also the source of the meta description. */
export function AnswerCard({ text, label = 'התשובה בקצרה' }: { text: string; label?: string }) {
  return (
    <div className={styles.answer}>
      <span className={styles.answerLabel}>{label}</span>
      <p className={styles.answerText}>{text}</p>
    </div>
  );
}

const MD_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Strips [label](href) links down to their label, e.g. for structured data. */
export const plainText = (text: string) => text.replace(MD_LINK, '$1');

/**
 * Text that may hold explicit [label](href) links. Internal hrefs become
 * client-side links, external ones open in a new tab; the plain stretches in
 * between still get the automatic contextual links.
 */
export function richText(text: string, links?: LinkBudget): ReactNode {
  if (!text.includes('](')) return linkify(text, links);
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(MD_LINK)) {
    const [whole, label = '', href = ''] = m;
    const at = m.index ?? 0;
    if (at > last) out.push(<span key={`t${last}`}>{linkify(text.slice(last, at), links)}</span>);
    if (href.startsWith('/')) {
      links?.take(href);
      out.push(<Link key={`l${at}`} href={href}>{label}</Link>);
    } else {
      out.push(
        <a key={`l${at}`} href={href} target="_blank" rel="noopener noreferrer">
          {label}
          <span className="visually-hidden"> (נפתח בחלון חדש)</span>
        </a>,
      );
    }
    last = at + whole.length;
  }
  if (last < text.length) out.push(<span key={`t${last}`}>{linkify(text.slice(last), links)}</span>);
  return out;
}

export function Blocks({ blocks, links }: { blocks: Block[]; links?: LinkBudget }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === 'p') {
          return (
            <p key={i}>
              {block.lead && <strong>{block.lead} </strong>}
              {richText(block.text, links)}
            </p>
          );
        }
        if (block.type === 'h3') {
          return (
            <h3 key={i} className={styles.subHeading}>
              {block.text}
            </h3>
          );
        }
        if (block.type === 'table') {
          return (
            <div key={i} className={styles.tableWrap} tabIndex={0} role="region" aria-label={block.head.join(' / ')}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {block.head.map((h, j) => (
                      <th key={j} scope="col" data-align={block.align?.[j]}>
                        {richText(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, j) => (
                        <td key={j} data-align={block.align?.[j]}>
                          {richText(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        const List = block.type === 'ol' ? 'ol' : 'ul';
        return (
          <List key={i} className={styles.bullets} data-ordered={block.type === 'ol' ? 'true' : undefined}>
            {block.items.map((item, j) => (
              <li key={j}>{richText(item, links)}</li>
            ))}
          </List>
        );
      })}
    </>
  );
}

export function ArticleSection({ section, links }: { section: ContentSection; links?: LinkBudget }) {
  return (
    <section>
      {section.heading && <h2 className={styles.sectionHeading}>{section.heading}</h2>}
      <Blocks blocks={section.blocks} links={links} />
    </section>
  );
}

type FaqItem = FaqGroup['items'][number];

export function FaqList({
  items, title = 'שאלות נפוצות', id = 'faq-heading', links,
}: { items: FaqItem[]; title?: string; id?: string; links?: LinkBudget }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={title ? id : undefined}>
      {title && (
        <h2 id={id} className={styles.sectionHeading}>
          {title}
        </h2>
      )}
      <div className={styles.faq}>
        {items.map((item) => (
          <details key={item.q} className={styles.faqItem}>
            <summary className={styles.faqQuestion}>{item.q}</summary>
            <div className={styles.faqAnswer}>
              <p>{richText(item.a, links)}</p>
              {item.link && (
                <p>
                  <Link href={item.link.href} className={styles.faqLink}>{item.link.label} ←</Link>
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

export interface SourceLink {
  label: string;
  url: string;
}

export function Sources({ sources }: { sources: SourceLink[] }) {
  if (!sources.length) return null;
  return (
    <section className={styles.sources} aria-labelledby="sources-heading">
      <h2 id="sources-heading" className={styles.sourcesTitle}>
        מקורות ומידע רשמי
      </h2>
      <p className={styles.sourcesNote}>
        קישורים לאתרים רשמיים. המידע באתרים אלה עשוי להתעדכן מעת לעת.
      </p>
      <ul className={styles.sourcesList}>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              <ExternalIcon />
              {s.label}
              <span className="visually-hidden"> (נפתח בחלון חדש)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function InternalLinks({ links }: { links: { label: string; href: string }[] }) {
  if (!links.length) return null;
  return (
    <section aria-labelledby="internal-heading">
      <h2 id="internal-heading" className={styles.sectionHeading}>
        המשיכו לקרוא בנושאים קשורים
      </h2>
      <div className={styles.links}>
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function UpdatedOn({ date }: { date: string }) {
  const formatted = new Intl.DateTimeFormat('he-IL', { dateStyle: 'long' }).format(new Date(date));
  return (
    <span className={styles.metaItem}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
      עודכן לאחרונה: <time dateTime={date}>{formatted}</time>
    </span>
  );
}

export function LegalDisclaimer() {
  return (
    <p className={styles.disclaimer}>
      המידע בעמוד זה הוא מידע כללי ואינו מהווה תחליף לייעוץ משפטי פרטני המתחשב בנסיבות המקרה.
    </p>
  );
}

export { styles as articleStyles };
