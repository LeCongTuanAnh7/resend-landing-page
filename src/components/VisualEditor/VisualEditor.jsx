import React, { useState } from 'react';
import { Check, Palette, PenTool, Send, Sparkles } from 'lucide-react';
import styles from './VisualEditor.module.scss';

const EDITOR_THEMES = [
  { id: 'violet', label: 'Obsidian Violet', accent: '#8B5CF6' },
  { id: 'sky', label: 'Electric Blue', accent: '#00A3FF' },
  { id: 'emerald', label: 'Emerald Mint', accent: '#10B981' },
];

export function VisualEditor() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [subject, setSubject] = useState('Weekly Newsletter');
  const [statusMsg, setStatusMsg] = useState('');

  const activeTheme = EDITOR_THEMES[themeIndex];

  const handleAction = (label) => {
    setStatusMsg(label);
    setTimeout(() => setStatusMsg(''), 2200);
  };

  return (
    <section id="editor" className={styles.editor}>
      <div className={styles['editor__inner']}>
        <div className={styles['editor__icon-tile']} aria-hidden="true">
          <div className={styles['editor__orb']} />
          <PenTool size={22} className={styles['editor__orb-icon']} />
        </div>

        <h2 className={styles['editor__title']}>
          Write using a delightful editor
        </h2>
        <p className={styles['editor__subtitle']}>
          A modern editor that makes it easy for anyone to write, format, and
          send emails. Visually build your email and change the design by adding
          custom styles.
        </p>

        <div className={styles['editor__window']}>
          <div className={styles['editor__toolbar']}>
            <div className={styles['editor__toolbar-left']}>
              <button
                type="button"
                className={styles['editor__style-btn']}
                onClick={() =>
                  setThemeIndex((prev) => (prev + 1) % EDITOR_THEMES.length)
                }
              >
                <Palette size={14} />
                <span>Styles · {activeTheme.label}</span>
              </button>
              <span className={styles['editor__doc-name']}>
                Weekly Acme Newsletter
              </span>
              <span className={styles['editor__saved']}>a day ago</span>
            </div>

            <div className={styles['editor__toolbar-right']}>
              {statusMsg && (
                <span className={styles['editor__toast']}>
                  <Check size={13} />
                  <span>{statusMsg}</span>
                </span>
              )}
              <button
                type="button"
                className={styles['editor__test-btn']}
                onClick={() => handleAction('Test email sent')}
              >
                Test
              </button>
              <button
                type="button"
                className={styles['editor__send-btn']}
                onClick={() => handleAction('Broadcast queued')}
              >
                <Send size={13} />
                <span>Send</span>
              </button>
            </div>
          </div>

          <div className={styles['editor__headers']}>
            <div className={styles['editor__field']}>
              <span className={styles['editor__field-label']}>From</span>
              <span className={styles['editor__field-value']}>
                your.name@acme.com
              </span>
            </div>
            <div className={styles['editor__field']}>
              <span className={styles['editor__field-label']}>To</span>
              <span className={styles['editor__field-pill']}>
                Newsletter Subscribers
              </span>
            </div>
            <label className={styles['editor__field']}>
              <span className={styles['editor__field-label']}>Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={styles['editor__field-input']}
                aria-label="Email subject"
              />
            </label>
          </div>

          <div className={styles['editor__canvas']}>
            <div
              className={styles['editor__banner']}
              style={{
                borderColor: `${activeTheme.accent}44`,
                background: `radial-gradient(circle at 30% 20%, ${activeTheme.accent}2e, rgba(14, 16, 20, 0.96) 72%)`,
              }}
            >
              <Sparkles
                size={20}
                style={{ color: activeTheme.accent }}
                aria-hidden="true"
              />
              <span className={styles['editor__banner-tag']}>
                Issue #42 · Product Release
              </span>
              <h3 className={styles['editor__banner-title']}>{subject}</h3>
            </div>

            <div className={styles['editor__copy']}>
              <p>
                Hey subscribers — we just shipped modular webhooks, dark-mode
                React Email previews, and global edge routing for sub-50ms
                transactional sends.
              </p>
              <span
                className={styles['editor__canvas-cta']}
                style={{ backgroundColor: activeTheme.accent }}
              >
                Explore the changelog
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
