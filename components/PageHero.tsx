import styles from './PageHero.module.css';

interface PageHeroProps {
  title: string;
  lead?: string;
  eyebrow?: string;
  children?: React.ReactNode;
}

export function PageHero({ title, lead, eyebrow, children }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.inner}>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h1 className={styles.title}>{title}</h1>
          {lead && <p className={styles.lead}>{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
