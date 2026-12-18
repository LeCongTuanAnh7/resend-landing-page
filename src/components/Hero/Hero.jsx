import React, { useState } from 'react';
import { Check, ChevronRight, Copy } from 'lucide-react';
import { AGENT_PROMPT_TEXT } from '../../data/landingData';
import styles from './Hero.module.scss';

const CUBE_FACES = ['front', 'back', 'right', 'left', 'top', 'bottom'];
const CUBE_CELLS = Array.from({ length: 9 }, (_, index) => index);

export function Hero({ onOpenAuth }) {
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ x: -24, y: 36 });

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT_TEXT);
    } catch {
      // Fallback ignored in restricted environments
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStageMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -24 - relY * 26,
      y: 36 + relX * 34,
    });
  };

  const handleStageLeave = () => {
    setTilt({ x: -24, y: 36 });
  };

  return (
    <section id="top" className={styles.hero}>
      <div className={styles['hero__beam']} aria-hidden="true" />
      <div className={styles['hero__floor']} aria-hidden="true" />

      <div className={styles['hero__inner']}>
        <div className={styles['hero__content']}>
          <a href="#mcp" className={styles['hero__badge']}>
            <span className={styles['hero__badge-dot']} />
            <span>MCP Server &amp; SDKs 2.0</span>
            <ChevronRight size={13} />
          </a>

          <h1 className={styles['hero__title']}>
            Email for
            <br />
            developers
          </h1>

          <p className={styles['hero__subtitle']}>
            The best way to reach humans instead of spam folders. Deliver
            transactional and marketing emails at scale.
          </p>

          <div className={styles['hero__actions']}>
            <button
              type="button"
              className={styles['hero__primary-btn']}
              onClick={() => onOpenAuth('signup')}
            >
              <span>Get started</span>
              <ChevronRight size={15} />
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

        <div
          className={styles['hero__visual']}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          aria-hidden="true"
        >
          <div className={styles['hero__cube-glow']} />
          <div className={styles['hero__cube-scene']}>
            <div
              className={styles['hero__cube']}
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              {CUBE_FACES.map((face) => (
                <div
                  key={face}
                  className={`${styles['hero__cube-face']} ${
                    styles[`hero__cube-face--${face}`]
                  }`}
                >
                  {CUBE_CELLS.map((cell) => (
                    <span
                      key={cell}
                      className={`${styles['hero__cube-tile']} ${
                        cell === 4 ? styles['hero__cube-tile--highlight'] : ''
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className={styles['hero__cube-shadow']} />
        </div>
      </div>
    </section>
  );
}
