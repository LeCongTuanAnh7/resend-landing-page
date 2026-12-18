import React, { useState } from 'react';
import {
  Atom,
  ChevronRight,
  Monitor,
  Moon,
  Smartphone,
  Sun,
} from 'lucide-react';
import { REACT_EMAIL_FILES } from '../../data/landingData';
import { highlightCodeLine } from '../../utils/syntaxHighlight';
import styles from './ReactEmailSection.module.scss';

export function ReactEmailSection({ onOpenAuth }) {
  const [activeFileId, setActiveFileId] = useState(REACT_EMAIL_FILES[0].id);
  const [viewMode, setViewMode] = useState('desktop');
  const [themeMode, setThemeMode] = useState('dark');

  const activeFile =
    REACT_EMAIL_FILES.find((f) => f.id === activeFileId) || REACT_EMAIL_FILES[0];
  const lines = activeFile.code.split('\n');

  return (
    <section id="react-email" className={styles['react-email']}>
      <div className={styles['react-email__inner']}>
        <div className={styles['react-email__icon-tile']} aria-hidden="true">
          <Atom size={36} strokeWidth={1.5} />
        </div>

        <h2 className={styles['react-email__title']}>
          Develop emails using React
        </h2>
        <p className={styles['react-email__subtitle']}>
          Create beautiful templates without having to deal with{' '}
          <code>&lt;table&gt;</code> layouts and HTML. Powered by react-email,
          our open source component library.
        </p>

        <div className={styles['react-email__ctas']}>
          <button
            type="button"
            className={styles['react-email__primary-btn']}
            onClick={() => onOpenAuth?.('signup')}
          >
            <span>Get started</span>
            <ChevronRight size={15} />
          </button>
          <a href="#integrate" className={styles['react-email__secondary-btn']}>
            <span>Check the docs</span>
            <ChevronRight size={15} />
          </a>
        </div>

        <div className={styles['react-email__ide']}>
          <div className={styles['react-email__ide-bar']}>
            <div className={styles['react-email__dots']} aria-hidden="true">
              <span className={styles['react-email__dot-red']} />
              <span className={styles['react-email__dot-yellow']} />
              <span className={styles['react-email__dot-green']} />
            </div>

            <span className={styles['react-email__ide-title']}>
              {activeFile.label}
            </span>

            <div className={styles['react-email__switches']}>
              <div className={styles['react-email__switch-group']}>
                <button
                  type="button"
                  aria-label="Desktop preview"
                  onClick={() => setViewMode('desktop')}
                  className={`${styles['react-email__switch-btn']} ${
                    viewMode === 'desktop'
                      ? styles['react-email__switch-btn--active']
                      : ''
                  }`}
                >
                  <Monitor size={14} />
                </button>
                <button
                  type="button"
                  aria-label="Mobile preview"
                  onClick={() => setViewMode('mobile')}
                  className={`${styles['react-email__switch-btn']} ${
                    viewMode === 'mobile'
                      ? styles['react-email__switch-btn--active']
                      : ''
                  }`}
                >
                  <Smartphone size={14} />
                </button>
              </div>

              <div className={styles['react-email__switch-group']}>
                <button
                  type="button"
                  aria-label="Dark preview"
                  onClick={() => setThemeMode('dark')}
                  className={`${styles['react-email__switch-btn']} ${
                    themeMode === 'dark'
                      ? styles['react-email__switch-btn--active']
                      : ''
                  }`}
                >
                  <Moon size={14} />
                </button>
                <button
                  type="button"
                  aria-label="Light preview"
                  onClick={() => setThemeMode('light')}
                  className={`${styles['react-email__switch-btn']} ${
                    themeMode === 'light'
                      ? styles['react-email__switch-btn--active']
                      : ''
                  }`}
                >
                  <Sun size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className={styles['react-email__panes']}>
            <aside className={styles['react-email__sidebar']}>
              <ul className={styles['react-email__file-list']}>
                {REACT_EMAIL_FILES.map((file) => {
                  const isActive = file.id === activeFile.id;
                  return (
                    <li key={file.id}>
                      <button
                        type="button"
                        onClick={() => setActiveFileId(file.id)}
                        className={`${styles['react-email__file-btn']} ${
                          isActive ? styles['react-email__file-btn--active'] : ''
                        }`}
                      >
                        <span className={styles['react-email__ts-badge']}>
                          TS
                        </span>
                        <span>{file.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            <div className={styles['react-email__code-pane']}>
              <pre className={styles['react-email__pre']}>
                <code>
                  {lines.map((line, idx) => (
                    <span key={idx} className={styles['react-email__code-line']}>
                      <span className={styles['react-email__line-num']}>
                        {idx + 1}
                      </span>
                      <span>{highlightCodeLine(line)}</span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>

            <div className={styles['react-email__preview-pane']}>
              <div
                className={`${styles['react-email__email-card']} ${
                  viewMode === 'mobile'
                    ? styles['react-email__email-card--mobile']
                    : ''
                } ${
                  themeMode === 'dark'
                    ? styles['react-email__email-card--dark']
                    : ''
                }`}
              >
                <div className={styles['react-email__orb']} aria-hidden="true">
                  <span className={styles['react-email__orb-core']} />
                </div>
                <h3 className={styles['react-email__email-heading']}>
                  {activeFile.preview.heading}
                </h3>
                <p className={styles['react-email__email-text']}>
                  {activeFile.preview.greeting}
                </p>
                <p className={styles['react-email__email-text']}>
                  {activeFile.preview.body}
                </p>
                <button
                  type="button"
                  className={styles['react-email__email-cta']}
                >
                  {activeFile.preview.cta}
                </button>
                <span className={styles['react-email__email-foot']}>
                  {activeFile.preview.footnote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
