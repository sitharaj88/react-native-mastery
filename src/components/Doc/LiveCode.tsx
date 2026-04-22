import React, { useEffect, useMemo, useRef, useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import styles from './LiveCode.module.css';

interface LiveCodeProps {
  code: string;
  title?: string;
  language?: 'js' | 'ts';
  rows?: number;
  showLineNumbers?: boolean;
  autoRun?: boolean;
  description?: string;
}

interface LogEntry {
  level: 'log' | 'error' | 'warn' | 'info';
  value: string;
}

function formatValue(v: unknown): string {
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'string') return v;
  if (typeof v === 'function') return `[Function: ${v.name || 'anonymous'}]`;
  if (typeof v === 'object') {
    try {
      return JSON.stringify(v, null, 2);
    } catch {
      return String(v);
    }
  }
  return String(v);
}

function runCode(source: string): LogEntry[] {
  const logs: LogEntry[] = [];
  const capture = (level: LogEntry['level']) => (...args: unknown[]) => {
    logs.push({ level, value: args.map(formatValue).join(' ') });
  };
  const fakeConsole = {
    log: capture('log'),
    error: capture('error'),
    warn: capture('warn'),
    info: capture('info'),
  };
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function('console', `"use strict";\n${source}`);
    const result = fn(fakeConsole);
    if (result !== undefined) {
      logs.push({ level: 'log', value: `=> ${formatValue(result)}` });
    }
  } catch (err) {
    logs.push({ level: 'error', value: err instanceof Error ? err.message : String(err) });
  }
  return logs;
}

function LiveCodeInner({
  code,
  title,
  rows = 10,
  autoRun = false,
  description,
}: LiveCodeProps) {
  const [source, setSource] = useState(code);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [justCopied, setJustCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (autoRun) {
      setLogs(runCode(source));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRun = () => setLogs(runCode(source));
  const handleReset = () => { setSource(code); setLogs([]); };
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setJustCopied(true);
      setTimeout(() => setJustCopied(false), 1400);
    } catch {/* noop */}
  };

  const lineCount = useMemo(() => source.split('\n').length, [source]);

  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <span className={styles.kind}>▶ Live playground</span>
          {title && <span className={styles.title}>{title}</span>}
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={handleRun} className={`${styles.btn} ${styles.btnRun}`}>
            Run
          </button>
          <button type="button" onClick={handleCopy} className={styles.btn}>
            {justCopied ? 'Copied!' : 'Copy'}
          </button>
          <button type="button" onClick={handleReset} className={styles.btn}>
            Reset
          </button>
        </div>
      </header>

      {description && <p className={styles.desc}>{description}</p>}

      <div className={styles.editorWrap}>
        <div className={styles.gutter} aria-hidden>
          {Array.from({ length: Math.max(lineCount, rows) }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          value={source}
          onChange={(e) => setSource(e.target.value)}
          spellCheck={false}
          rows={rows}
          className={styles.editor}
          aria-label="Live code editor"
        />
      </div>

      <div className={styles.console}>
        <div className={styles.consoleHeader}>
          <span className={styles.consoleLabel}>console</span>
          {logs.length > 0 && (
            <button type="button" onClick={() => setLogs([])} className={styles.clearBtn}>
              Clear
            </button>
          )}
        </div>
        <div className={styles.consoleBody}>
          {logs.length === 0 ? (
            <div className={styles.consoleEmpty}>Click <strong>Run</strong> to see the output.</div>
          ) : (
            logs.map((log, i) => (
              <pre key={i} className={`${styles.logLine} ${styles[`log-${log.level}`]}`}>{log.value}</pre>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default function LiveCode(props: LiveCodeProps) {
  return (
    <BrowserOnly fallback={<div className={styles.wrap} style={{ minHeight: 220 }} />}>
      {() => <LiveCodeInner {...props} />}
    </BrowserOnly>
  );
}
