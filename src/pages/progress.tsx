import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useAllDocsData } from '@docusaurus/plugin-content-docs/client';
import styles from './progress.module.css';

const STORAGE_KEY = 'rnt-progress-v1';

interface DocMeta {
  id: string;
  path: string;
  title: string;
  moduleLabel: string;
}

interface ModuleSummary {
  label: string;
  total: number;
  done: number;
  items: { title: string; path: string; done: boolean }[];
}

function readProgress(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function writeProgress(map: Record<string, number>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  window.dispatchEvent(new CustomEvent('rnt-progress-change'));
}

const MODULE_ORDER = [
  'Welcome',
  'Ecosystem',
  'JavaScript & TypeScript',
  'React Fundamentals',
  'React Native Core',
  'Navigation & Routing',
  'State Management',
  'Networking & API',
  'Firebase & Backend',
  'Animations & Gestures',
  'Native Modules',
  'Testing & QA',
  'Performance',
  'Publishing & Deployment',
  'Advanced Topics',
  'Architecture',
  'Design Patterns',
];

function moduleLabelForPath(path: string): string {
  if (path.endsWith('/intro') || path.endsWith('/intro/')) return 'Welcome';
  const m = path.match(/\/docs\/([^/]+)/);
  if (!m) return 'Other';
  const slug = m[1];
  const map: Record<string, string> = {
    'ecosystem': 'Ecosystem',
    'javascript-typescript': 'JavaScript & TypeScript',
    'react-fundamentals': 'React Fundamentals',
    'react-native-core': 'React Native Core',
    'navigation-routing': 'Navigation & Routing',
    'state-management': 'State Management',
    'networking-api': 'Networking & API',
    'firebase-backend': 'Firebase & Backend',
    'animations-gestures': 'Animations & Gestures',
    'native-modules': 'Native Modules',
    'testing-qa': 'Testing & QA',
    'performance': 'Performance',
    'publishing-deployment': 'Publishing & Deployment',
    'advanced-topics': 'Advanced Topics',
    'architecture': 'Architecture',
    'patterns': 'Design Patterns',
  };
  return map[slug] ?? slug;
}

function ProgressDashboardInner() {
  const allDocs = useAllDocsData();
  const [progress, setProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    setProgress(readProgress());
    const handler = () => setProgress(readProgress());
    window.addEventListener('rnt-progress-change', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('rnt-progress-change', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const docs: DocMeta[] = useMemo(() => {
    const pluginData = Object.values(allDocs)[0];
    const version = pluginData?.versions?.[0];
    if (!version) return [];
    return (version.docs ?? []).map((d: { id: string; path: string }) => ({
      id: d.id,
      path: d.path,
      title: d.id.split('/').pop()?.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) ?? d.id,
      moduleLabel: moduleLabelForPath(d.path),
    }));
  }, [allDocs]);

  const modules: ModuleSummary[] = useMemo(() => {
    const byModule = new Map<string, ModuleSummary>();
    for (const d of docs) {
      const label = d.moduleLabel;
      if (!byModule.has(label)) byModule.set(label, { label, total: 0, done: 0, items: [] });
      const m = byModule.get(label)!;
      m.total += 1;
      const done = Boolean(progress[d.path]);
      if (done) m.done += 1;
      m.items.push({ title: d.title, path: d.path, done });
    }
    const ordered: ModuleSummary[] = [];
    for (const label of MODULE_ORDER) {
      const m = byModule.get(label);
      if (m) {
        ordered.push(m);
        byModule.delete(label);
      }
    }
    for (const m of byModule.values()) ordered.push(m);
    return ordered;
  }, [docs, progress]);

  const totalDone = modules.reduce((a, m) => a + m.done, 0);
  const totalDocs = modules.reduce((a, m) => a + m.total, 0);
  const overall = totalDocs > 0 ? Math.round((totalDone / totalDocs) * 100) : 0;

  const earned = [
    { threshold: 1, label: 'First step', icon: '🌱' },
    { threshold: 10, label: 'Foundation laid', icon: '🧱' },
    { threshold: 25, label: 'Quarter way', icon: '🚶' },
    { threshold: 50, label: 'Halfway hero', icon: '🏃' },
    { threshold: 75, label: 'Three-quarters', icon: '🚀' },
    { threshold: 100, label: 'Completionist', icon: '🏆' },
  ].map((m) => ({ ...m, unlocked: overall >= m.threshold }));

  const reset = () => {
    if (!confirm('Reset all progress? This cannot be undone.')) return;
    writeProgress({});
    setProgress({});
  };

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroEyebrow}>
            <span className={styles.heroEyebrowDot} /> Your learning dashboard
          </div>
          <h1 className={styles.heroTitle}>Track your progress</h1>
          <p className={styles.heroDesc}>
            Your progress is saved locally in this browser. Mark topics complete as you go to earn milestones.
          </p>

          <div className={styles.statsGrid}>
            <div className={styles.stat}>
              <div className={styles.statValue}>{overall}%</div>
              <div className={styles.statLabel}>Complete</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>{totalDone}</div>
              <div className={styles.statLabel}>Topics done</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>{totalDocs - totalDone}</div>
              <div className={styles.statLabel}>Remaining</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>{modules.filter((m) => m.done === m.total && m.total > 0).length}</div>
              <div className={styles.statLabel}>Modules mastered</div>
            </div>
          </div>

          <div className={styles.overallBar}>
            <div className={styles.overallFill} style={{ width: `${overall}%` }} />
          </div>
        </div>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Milestones</h2>
        <div className={styles.milestones}>
          {earned.map((m, i) => (
            <div key={i} className={`${styles.milestone} ${m.unlocked ? styles.unlocked : styles.locked}`}>
              <div className={styles.milestoneIcon}>{m.unlocked ? m.icon : '🔒'}</div>
              <div className={styles.milestoneLabel}>{m.label}</div>
              <div className={styles.milestoneThreshold}>{m.threshold}%</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>By module</h2>
          <button type="button" onClick={reset} className={styles.resetBtn}>Reset all progress</button>
        </div>
        <div className={styles.modules}>
          {modules.map((m) => {
            const pct = m.total > 0 ? Math.round((m.done / m.total) * 100) : 0;
            return (
              <article key={m.label} className={styles.module}>
                <header className={styles.moduleHead}>
                  <h3 className={styles.moduleTitle}>{m.label}</h3>
                  <span className={styles.moduleCount}>{m.done} / {m.total}</span>
                </header>
                <div className={styles.moduleBar}>
                  <div className={styles.moduleFill} style={{ width: `${pct}%` }} />
                </div>
                <ul className={styles.moduleList}>
                  {m.items.map((it) => (
                    <li key={it.path} className={styles.moduleItem}>
                      <span className={`${styles.itemMark} ${it.done ? styles.markDone : ''}`} aria-hidden>
                        {it.done ? '✓' : '○'}
                      </span>
                      <Link to={it.path} className={styles.itemLink}>{it.title}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default function ProgressPage() {
  return (
    <Layout title="Your progress" description="Track your React Native training progress across all 13 modules.">
      <BrowserOnly>{() => <ProgressDashboardInner />}</BrowserOnly>
    </Layout>
  );
}
