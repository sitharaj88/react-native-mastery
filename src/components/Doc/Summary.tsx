import React from 'react';
import styles from './Summary.module.css';

interface SummaryProps {
  title?: string;
  points: string[];
}

export default function Summary({ title = 'Recap', points }: SummaryProps) {
  return (
    <section className={styles.box}>
      <header className={styles.header}>
        <span className={styles.icon} aria-hidden>📝</span>
        <h3 className={styles.title}>{title}</h3>
      </header>
      <ul className={styles.list}>
        {points.map((p, i) => (
          <li key={i} className={styles.item}>
            <span className={styles.dot} aria-hidden />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
