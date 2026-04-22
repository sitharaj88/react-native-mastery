import React from 'react';
import styles from './LearningObjectives.module.css';

interface LearningObjectivesProps {
  items: string[];
  title?: string;
}

export default function LearningObjectives({ items, title = "What you'll learn" }: LearningObjectivesProps) {
  return (
    <section className={styles.box} aria-labelledby="learning-objectives">
      <header className={styles.header}>
        <span className={styles.icon} aria-hidden>🎯</span>
        <h3 id="learning-objectives" className={styles.title}>{title}</h3>
      </header>
      <ul className={styles.list}>
        {items.map((item, i) => (
          <li key={i} className={styles.item}>
            <span className={styles.check} aria-hidden>✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
