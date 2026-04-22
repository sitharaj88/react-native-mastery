import React, { useEffect, useState } from 'react';
import { useLocation } from '@docusaurus/router';
import BrowserOnly from '@docusaurus/BrowserOnly';
import styles from './DocHeader.module.css';

interface DocHeaderProps {
  module?: string;
  duration?: string;
  readingTime?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  updated?: string;
  tags?: string[];
}

const STORAGE_KEY = 'rnt-progress-v1';

function readProgress(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function writeProgress(map: Record<string, number>) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  window.dispatchEvent(new CustomEvent('rnt-progress-change'));
}

function ProgressToggle() {
  const location = useLocation();
  const key = location.pathname;
  const [done, setDone] = useState(false);

  useEffect(() => {
    const map = readProgress();
    setDone(Boolean(map[key]));
  }, [key]);

  const toggle = () => {
    const map = readProgress();
    if (map[key]) {
      delete map[key];
      setDone(false);
    } else {
      map[key] = Date.now();
      setDone(true);
    }
    writeProgress(map);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`${styles.progressBtn} ${done ? styles.progressDone : ''}`}
      aria-pressed={done}
    >
      <span className={styles.progressIcon} aria-hidden>{done ? '✓' : '○'}</span>
      {done ? 'Completed' : 'Mark as complete'}
    </button>
  );
}

export default function DocHeader({
  module,
  duration,
  readingTime,
  difficulty,
  updated,
  tags,
}: DocHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.metaRow}>
        {module && (
          <span className={styles.pillPrimary}>
            <span aria-hidden>📘</span> {module}
          </span>
        )}
        {difficulty && (
          <span className={`${styles.pill} ${styles[`diff${difficulty}`]}`}>
            {difficulty}
          </span>
        )}
        {duration && (
          <span className={styles.pill}>
            <span aria-hidden>⏱</span> {duration}
          </span>
        )}
        {readingTime && (
          <span className={styles.pill}>
            <span aria-hidden>📖</span> {readingTime}
          </span>
        )}
        {updated && (
          <span className={styles.pillMuted}>
            Updated {updated}
          </span>
        )}
      </div>
      {tags && tags.length > 0 && (
        <div className={styles.tagRow}>
          {tags.map((t) => (
            <span key={t} className={styles.tag}>#{t}</span>
          ))}
        </div>
      )}
      <BrowserOnly>{() => <ProgressToggle />}</BrowserOnly>
    </div>
  );
}
