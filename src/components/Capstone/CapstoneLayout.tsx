import React from 'react';
import Link from '@docusaurus/Link';
import styles from './CapstoneLayout.module.css';

export interface CapstoneMeta {
  emoji: string;
  title: string;
  tagline: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  outcomes: string[];
  stack: string[];
  modules: string[];
}

interface Props {
  meta: CapstoneMeta;
  children: React.ReactNode;
}

const DIFF_CLASS: Record<CapstoneMeta['difficulty'], string> = {
  Beginner: styles.levelBeg,
  Intermediate: styles.levelInt,
  Advanced: styles.levelAdv,
};

export default function CapstoneLayout({ meta, children }: Props) {
  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb}>
        <Link to="/capstones">← All capstones</Link>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroEmoji}>{meta.emoji}</div>
        <div className={styles.heroBody}>
          <div className={styles.metaRow}>
            <span className={`${styles.pill} ${DIFF_CLASS[meta.difficulty]}`}>{meta.difficulty}</span>
            <span className={styles.pillMuted}>⏱ {meta.duration}</span>
          </div>
          <h1 className={styles.title}>{meta.title}</h1>
          <p className={styles.tagline}>{meta.tagline}</p>
        </div>
      </header>

      <section className={styles.summary}>
        <div className={styles.summaryCol}>
          <h3 className={styles.colTitle}>You will be able to</h3>
          <ul className={styles.outcomeList}>
            {meta.outcomes.map((o, i) => (
              <li key={i}><span className={styles.check}>✓</span>{o}</li>
            ))}
          </ul>
        </div>
        <div className={styles.summaryCol}>
          <h3 className={styles.colTitle}>Modules you will apply</h3>
          <div className={styles.chips}>
            {meta.modules.map((m) => (
              <span key={m} className={styles.chip}>{m}</span>
            ))}
          </div>
          <h3 className={`${styles.colTitle} ${styles.colTitleMt}`}>Stack you will use</h3>
          <div className={styles.chips}>
            {meta.stack.map((t) => (
              <span key={t} className={`${styles.chip} ${styles.chipTech}`}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <article className={styles.content}>{children}</article>
    </div>
  );
}
