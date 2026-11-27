import { useEffect } from 'react';
import styles from './PaymentResult.module.css';

const COPY = {
  success: {
    title: 'Pago aceptado',
    description: 'Tu pago se confirmó correctamente.',
  },
  failed: {
    title: 'Pago no completado',
    description: 'No pudimos confirmar el pago. Revisa los datos e inténtalo otra vez.',
  },
};

function ResultIcon({ status }) {
  return (
    <svg className={styles.icon} viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      <circle className={styles.ring} cx="80" cy="80" r="66" />
      {status === 'success' && (
        <g className={styles.sparks}>
          <circle cx="80" cy="14" r="2.5" />
          <circle cx="141" cy="53" r="2" />
          <circle cx="21" cy="106" r="2" />
        </g>
      )}
      <circle className={styles.disc} cx="80" cy="80" r="48" />
      {status === 'success' ? (
        <path className={styles.symbol} pathLength="1" d="M58 81 L73 96 L103 65" />
      ) : (
        <g>
          <path className={styles.symbol} pathLength="1" d="M65 65 L95 95" />
          <path className={styles.symbol} pathLength="1" d="M95 65 L65 95" />
        </g>
      )}
    </svg>
  );
}

export function PaymentResult({ status }) {
  const copy = COPY[status];

  useEffect(() => {
    const previousTitle = document.title;
    const previousLang = document.documentElement.lang;
    document.title = copy.title;
    document.documentElement.lang = 'es';

    return () => {
      document.title = previousTitle;
      document.documentElement.lang = previousLang;
    };
  }, [copy.title]);

  return (
    <div className={styles.screen} data-status={status}>
      <main className={styles.content}>
        <div className={styles.iconWrap}>
          <ResultIcon status={status} />
        </div>
        <h1 className={styles.title}>{copy.title}</h1>
        <p className={styles.description}>{copy.description}</p>
      </main>
    </div>
  );
}
