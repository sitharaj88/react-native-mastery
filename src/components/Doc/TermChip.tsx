import React from 'react';
import styles from './TermChip.module.css';

interface TermChipProps {
  term: string;
  definition: string;
  children?: React.ReactNode;
}

export default function TermChip({ term, definition, children }: TermChipProps) {
  return (
    <span className={styles.chip} tabIndex={0} aria-label={`${term}: ${definition}`}>
      <span className={styles.term}>{children ?? term}</span>
      <span className={styles.tooltip} role="tooltip">
        <strong>{term}</strong>
        <span>{definition}</span>
      </span>
    </span>
  );
}
