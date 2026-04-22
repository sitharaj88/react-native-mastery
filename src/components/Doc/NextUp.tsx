import React from 'react';
import Link from '@docusaurus/Link';
import styles from './NextUp.module.css';

interface NextItem {
  title: string;
  href: string;
  description?: string;
  kind?: 'next' | 'prev' | 'related';
}

interface NextUpProps {
  items: NextItem[];
  title?: string;
}

const KIND_META: Record<NonNullable<NextItem['kind']>, { label: string; arrow: string; className: string }> = {
  prev: { label: 'Previous', arrow: '←', className: 'prev' },
  next: { label: 'Next up', arrow: '→', className: 'next' },
  related: { label: 'Related', arrow: '↗', className: 'related' },
};

export default function NextUp({ items, title = 'Keep going' }: NextUpProps) {
  return (
    <section className={styles.box} aria-labelledby="next-up">
      <header className={styles.header}>
        <span className={styles.icon} aria-hidden>🧭</span>
        <h3 id="next-up" className={styles.title}>{title}</h3>
      </header>
      <div className={styles.grid}>
        {items.map((item, i) => {
          const meta = KIND_META[item.kind ?? 'next'];
          return (
            <Link key={i} to={item.href} className={`${styles.card} ${styles[meta.className]}`}>
              <span className={styles.kindLabel}>
                <span className={styles.arrow} aria-hidden>{meta.arrow}</span>
                {meta.label}
              </span>
              <div className={styles.cardTitle}>{item.title}</div>
              {item.description && <p className={styles.cardDesc}>{item.description}</p>}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
