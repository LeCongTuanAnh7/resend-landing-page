import React, { useState } from 'react';
import { Check, Copy, Download, Github, Mail } from 'lucide-react';
import {
  NODE_FRAMEWORKS,
  SDK_CODE_SNIPPETS,
  SDK_LIST,
} from '../../data/landingData';
import { highlightCodeLine } from '../../utils/syntaxHighlight';
import styles from './IntegrateSection.module.scss';

export function IntegrateSection() {
  const [activeSdk, setActiveSdk] = useState('nodejs');
  const [activeFramework, setActiveFramework] = useState('Node.js');
  const [copied, setCopied] = useState(false);

  const codeString =
    activeSdk === 'nodejs'
      ? SDK_CODE_SNIPPETS.nodejs[activeFramework]
      : SDK_CODE_SNIPPETS[activeSdk];

  const codeLines = codeString.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeString);
    } catch {
      // Clipboard fallback ignored
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="integrate" className={styles.integrate}>
      <div className={styles['integrate__inner']}>
        <div className={styles['integrate__icon-tile']} aria-hidden="true">
          <div className={styles['integrate__icon-frame']}>
            <Mail size={34} strokeWidth={1.6} />
          </div>
        </div>

        <h2 className={styles['integrate__title']}>
          Integrate{' '}
          <span className={styles['integrate__title-accent']}>this morning</span>
        </h2>

        <p className={styles['integrate__subtitle']}>
          A simple, elegant interface so you can start sending emails in minutes.
          It fits right into your code with SDKs for your favorite programming
          languages.
        </p>

        <div
          className={styles['integrate__sdk-rail']}
          role="tablist"
          aria-label="SDK Languages"
        >
          {SDK_LIST.map((sdk) => {
            const isActive = activeSdk === sdk.id;
            return (
              <button
                key={sdk.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSdk(sdk.id)}
                className={`${styles['integrate__sdk-tab']} ${
                  isActive ? styles['integrate__sdk-tab--active'] : ''
                }`}
              >
                <span
                  className={styles['integrate__sdk-badge']}
                  style={
                    isActive
                      ? {
                          borderColor: `${sdk.accent}88`,
                          color: sdk.accent,
                          boxShadow: `0 0 22px -6px ${sdk.accent}`,
                        }
                      : undefined
                  }
                >
                  {sdk.badge}
                </span>
                <span className={styles['integrate__sdk-label']}>
                  {sdk.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles['integrate__code-window']}>
          <div className={styles['integrate__code-header']}>
            <div className={styles['integrate__frameworks']}>
              {activeSdk === 'nodejs' ? (
                NODE_FRAMEWORKS.map((fw) => (
                  <button
                    key={fw}
                    type="button"
                    onClick={() => setActiveFramework(fw)}
                    className={`${styles['integrate__framework-tab']} ${
                      activeFramework === fw
                        ? styles['integrate__framework-tab--active']
                        : ''
                    }`}
                  >
                    {fw}
                  </button>
                ))
              ) : (
                <span className={styles['integrate__framework-tab--active']}>
                  {SDK_LIST.find((s) => s.id === activeSdk)?.label} SDK
                </span>
              )}
            </div>

            <button
              type="button"
              className={styles['integrate__copy-btn']}
              onClick={handleCopy}
              aria-label="Copy code snippet"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className={styles['integrate__code-body']}>
            <pre className={styles['integrate__pre']}>
              <code>
                {codeLines.map((line, index) => (
                  <span key={index} className={styles['integrate__code-line']}>
                    <span className={styles['integrate__line-num']}>
                      {index + 1}
                    </span>
                    <span className={styles['integrate__line-text']}>
                      {highlightCodeLine(line)}
                    </span>
                  </span>
                ))}
              </code>
            </pre>
          </div>

          <div className={styles['integrate__code-footer']}>
            <a
              href="https://github.com/resend"
              target="_blank"
              rel="noreferrer"
              className={styles['integrate__footer-link']}
            >
              <Github size={14} />
              <span>View on GitHub</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className={styles['integrate__footer-link']}
            >
              <Download size={14} />
              <span>Download ZIP</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
