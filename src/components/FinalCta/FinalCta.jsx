import React from 'react';
import { ChevronRight } from 'lucide-react';
import styles from './FinalCta.module.scss';

export function FinalCta({ onOpenAuth }) {
  return (
    <section id="final-cta" className={styles['final-cta']}>
      <div className={styles['final-cta__glow']} aria-hidden="true" />
      <div className={styles['final-cta__inner']}>
        <h2 className={styles['final-cta__title']}>
          Email reimagined.
          <br />
          Available today.
        </h2>

        <button
          type="button"
          className={styles['final-cta__button']}
          onClick={() => onOpenAuth?.('signup')}
        >
          <span>Get started</span>
          <ChevronRight size={15} />
        </button>
      </div>

      <div className={styles['final-cta__watermark']} aria-hidden="true">
        Resend
      </div>
    </section>
  );
}
