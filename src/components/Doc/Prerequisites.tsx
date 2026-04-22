import React from 'react';
import Link from '@docusaurus/Link';
import styles from './Prerequisites.module.css';

interface PrereqItem {
  label: string;
  href?: string;
  level?: 'required' | 'recommended' | 'optional';
}

interface PrerequisitesProps {
  items: (string | PrereqItem)[];
  title?: string;
}

const LEVEL_META: Record<NonNullable<PrereqItem['level']>, { label: string; className: string }> = {
  required: { label: 'Required', className: 'levelRequired' },
  recommended: { label: 'Recommended', className: 'levelRecommended' },
  optional: { label: 'Optional', className: 'levelOptional' },
};

function normalize(item: string | PrereqItem): PrereqItem {
  return typeof item === 'string' ? { label: item, level: 'required' } : { level: 'required', ...item };
}

export default function Prerequisites({ items, title = 'Prerequisites' }: PrerequisitesProps) {
  const normalized = items.map(normalize);
  return (
    <section className={styles.box} aria-labelledby="prerequisites">
      <header className={styles.header}>
        <span className={styles.icon} aria-hidden>📋</span>
        <h3 id="prerequisites" className={styles.title}>{title}</h3>
      </header>
      <ul className={styles.list}>
        {normalized.map((item, i) => {
          const meta = LEVEL_META[item.level ?? 'required'];
          return (
            <li key={i} className={styles.item}>
              <span className={`${styles.badge} ${styles[meta.className]}`}>{meta.label}</span>
              {item.href ? (
                <Link to={item.href} className={styles.link}>{item.label}</Link>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
