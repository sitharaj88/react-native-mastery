import React, { useEffect, useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useAllDocsData } from '@docusaurus/plugin-content-docs/client';
import styles from './ProgressBar.module.css';

const STORAGE_KEY = 'rnt-progress-v1';

interface ProgressBarProps {
  compact?: boolean;
  label?: string;
}

function readProgress(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function ProgressBarInner({ compact = false, label = 'Your progress' }: ProgressBarProps) {
  const allDocs = useAllDocsData();
  const [done, setDone] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const updateCounts = () => {
      const pluginData = Object.values(allDocs)[0];
      const version = pluginData?.versions?.[0];
      const totalDocs = version?.docs?.length ?? 0;
      const progress = readProgress();
      setDone(Object.keys(progress).length);
      setTotal(totalDocs);
    };
    updateCounts();
    const handler = () => updateCounts();
    window.addEventListener('rnt-progress-change', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('rnt-progress-change', handler);
      window.removeEventListener('storage', handler);
    };
  }, [allDocs]);

  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;

  if (compact) {
    return (
      <div className={styles.compact} aria-label={`${pct}% complete`}>
        <div className={styles.compactBar}>
          <div className={styles.compactFill} style={{ width: `${pct}%` }} />
        </div>
        <span className={styles.compactLabel}>{pct}%</span>
      </div>
    );
  }

  return (
    <section className={styles.box}>
      <div className={styles.head}>
        <span className={styles.label}>{label}</span>
        <span className={styles.count}>{done} / {total} topics</span>
      </div>
      <div className={styles.bar}>
        <div className={styles.fill} style={{ width: `${pct}%` }}>
          {pct > 6 && <span className={styles.pct}>{pct}%</span>}
        </div>
      </div>
    </section>
  );
}

export default function ProgressBar(props: ProgressBarProps) {
  return (
    <BrowserOnly fallback={<div className={styles.box} style={{ height: 56 }} />}>
      {() => <ProgressBarInner {...props} />}
    </BrowserOnly>
  );
}
