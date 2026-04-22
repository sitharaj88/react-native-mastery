import React from 'react';
import Link from '@docusaurus/Link';
import styles from './Lab.module.css';

interface LabProps {
  title: string;
  duration?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  repo?: string;
  sandbox?: string;
  snack?: string;
  goal?: string;
  children: React.ReactNode;
}

export default function Lab({
  title,
  duration,
  difficulty,
  repo,
  sandbox,
  snack,
  goal,
  children,
}: LabProps) {
  return (
    <section className={styles.lab} aria-labelledby="lab-title">
      <header className={styles.header}>
        <div className={styles.chipRow}>
          <span className={styles.kind}>
            <span aria-hidden>🛠️</span> Hands-on Lab
          </span>
          {difficulty && (
            <span className={`${styles.chip} ${styles[`diff${difficulty}`]}`}>{difficulty}</span>
          )}
          {duration && <span className={styles.chip}>⏱ {duration}</span>}
        </div>
        <h3 id="lab-title" className={styles.title}>{title}</h3>
        {goal && <p className={styles.goal}>{goal}</p>}
      </header>

      <div className={styles.body}>{children}</div>

      {(repo || sandbox || snack) && (
        <footer className={styles.footer}>
          {repo && (
            <Link to={repo} className={styles.resourceLink}>
              <span aria-hidden>📦</span> Starter repo
            </Link>
          )}
          {sandbox && (
            <Link to={sandbox} className={styles.resourceLink}>
              <span aria-hidden>🧪</span> CodeSandbox
            </Link>
          )}
          {snack && (
            <Link to={snack} className={styles.resourceLink}>
              <span aria-hidden>📱</span> Expo Snack
            </Link>
          )}
        </footer>
      )}
    </section>
  );
}
