import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { AGENT_PROMPT_TEXT } from '../../data/landingData';
import { HeroCube } from './HeroCube';
import styles from './Hero.module.scss';

export function Hero({ onOpenAuth }) {
  const [copied, setCopied] = useState(false);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT_TEXT);
    } catch {
      // Fallback ignored in restricted environments
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="top" className={styles.hero}>
      <div className={styles['hero__beam']} aria-hidden="true" />
      <div className={styles['hero__slash']} aria-hidden="true" />
      <div className={styles['hero__floor']} aria-hidden="true" />

      <div className={styles['hero__inner']}>
        <div className={styles['hero__content']}>
          <h1 className={styles['hero__title']}>
            Email for
            <br />
            developers
          </h1>

          <p className={styles['hero__subtitle']}>
            The best way to reach humans instead of spam folders.{' '}
            <br />
            Deliver transactional and marketing emails at scale.
          </p>

          <div className={styles['hero__actions']}>
            <button
              type="button"
              className={styles['hero__primary-btn']}
              onClick={() => onOpenAuth('signup')}
            >
              <span>Get started</span>
            </button>

            <button
              type="button"
              className={styles['hero__secondary-btn']}
              onClick={handleCopyPrompt}
            >
              {copied ? (
                <>
                  <Check size={15} className={styles['hero__check-icon']} />
                  <span>Copied prompt</span>
                </>
              ) : (
                <>
                  <Copy size={15} />
                  <span>Copy agent prompt</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className={styles['hero__visual']} aria-hidden="true">
          <div className={styles['hero__cube-glow']} />
          <HeroCube />
          <div className={styles['hero__cube-shadow']} />
        </div>
      </div>
    </section>
  );
}
