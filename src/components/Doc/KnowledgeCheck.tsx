import React, { useMemo, useState } from 'react';
import styles from './KnowledgeCheck.module.css';

interface Question {
  q: string;
  options: string[];
  answer: number | number[];
  explain?: string;
}

interface KnowledgeCheckProps {
  title?: string;
  questions: Question[];
}

function arraysEqual(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((v, i) => v === sortedB[i]);
}

export default function KnowledgeCheck({ title = 'Knowledge check', questions }: KnowledgeCheckProps) {
  const [selected, setSelected] = useState<number[][]>(() => questions.map(() => []));
  const [submitted, setSubmitted] = useState(false);

  const isMulti = (q: Question) => Array.isArray(q.answer);

  const toggle = (qi: number, oi: number) => {
    if (submitted) return;
    setSelected((prev) => {
      const next = prev.map((arr) => [...arr]);
      const q = questions[qi];
      if (isMulti(q)) {
        next[qi] = next[qi].includes(oi) ? next[qi].filter((v) => v !== oi) : [...next[qi], oi];
      } else {
        next[qi] = [oi];
      }
      return next;
    });
  };

  const score = useMemo(() => {
    if (!submitted) return 0;
    let correct = 0;
    questions.forEach((q, i) => {
      const expected = isMulti(q) ? (q.answer as number[]) : [q.answer as number];
      if (arraysEqual(selected[i], expected)) correct += 1;
    });
    return correct;
  }, [submitted, selected, questions]);

  const reset = () => {
    setSelected(questions.map(() => []));
    setSubmitted(false);
  };

  const allAnswered = selected.every((sel) => sel.length > 0);

  return (
    <section className={styles.box} aria-labelledby="knowledge-check">
      <header className={styles.header}>
        <span className={styles.badge} aria-hidden>🧠</span>
        <h3 id="knowledge-check" className={styles.title}>{title}</h3>
        <span className={styles.meta}>{questions.length} question{questions.length > 1 ? 's' : ''}</span>
      </header>

      <ol className={styles.questions}>
        {questions.map((q, qi) => {
          const expected = isMulti(q) ? (q.answer as number[]) : [q.answer as number];
          const userAnswer = selected[qi];
          const isCorrect = submitted && arraysEqual(userAnswer, expected);
          return (
            <li key={qi} className={styles.question}>
              <div className={styles.qHeader}>
                <span className={styles.qNumber}>{qi + 1}</span>
                <p className={styles.qText}>
                  {q.q}
                  {isMulti(q) && <span className={styles.multiHint}> (select all that apply)</span>}
                </p>
              </div>
              <ul className={styles.options}>
                {q.options.map((opt, oi) => {
                  const isSelected = userAnswer.includes(oi);
                  const isAnswer = expected.includes(oi);
                  let state = '';
                  if (submitted) {
                    if (isAnswer) state = styles.correct;
                    else if (isSelected && !isAnswer) state = styles.incorrect;
                  } else if (isSelected) {
                    state = styles.selected;
                  }
                  return (
                    <li key={oi}>
                      <button
                        type="button"
                        onClick={() => toggle(qi, oi)}
                        className={`${styles.option} ${state}`}
                        disabled={submitted}
                        aria-pressed={isSelected}
                      >
                        <span className={styles.letter}>{String.fromCharCode(65 + oi)}</span>
                        <span className={styles.optText}>{opt}</span>
                        {submitted && isAnswer && <span className={styles.mark} aria-hidden>✓</span>}
                        {submitted && isSelected && !isAnswer && <span className={styles.mark} aria-hidden>✕</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {submitted && q.explain && (
                <div className={`${styles.explain} ${isCorrect ? styles.explainCorrect : styles.explainIncorrect}`}>
                  <strong>{isCorrect ? 'Correct.' : 'Review:'}</strong> {q.explain}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className={styles.actions}>
        {!submitted ? (
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            disabled={!allAnswered}
            className={styles.submit}
          >
            Check answers
          </button>
        ) : (
          <>
            <div className={styles.scorePill}>
              Score: <strong>{score} / {questions.length}</strong>
            </div>
            <button type="button" onClick={reset} className={styles.retry}>
              Try again
            </button>
          </>
        )}
      </div>
    </section>
  );
}
