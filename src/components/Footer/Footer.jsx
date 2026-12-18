import React from 'react';
import { Github, Linkedin, Twitter, Youtube } from 'lucide-react';
import { FOOTER_COLUMNS } from '../../data/landingData';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles['footer__divider']} aria-hidden="true" />
      <div className={styles['footer__inner']}>
        <div className={styles['footer__brand-col']}>
          <p className={styles['footer__address']}>
            2261 Market Street #5039
            <br />
            San Francisco, CA 94114
          </p>

          <div className={styles['footer__socials']}>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
              className={styles['footer__social-btn']}
            >
              <Twitter size={14} />
            </a>
            <a
              href="https://github.com/resend"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={styles['footer__social-btn']}
            >
              <Github size={14} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className={styles['footer__social-btn']}
            >
              <Linkedin size={14} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className={styles['footer__social-btn']}
            >
              <Youtube size={14} />
            </a>
          </div>

          <a href="#dashboard" className={styles['footer__status']}>
            <span className={styles['footer__status-dot']} />
            <span>All systems operational</span>
          </a>
        </div>

        <div className={styles['footer__columns']}>
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className={styles['footer__column']}>
              <h3 className={styles['footer__col-title']}>{column.title}</h3>
              <ul className={styles['footer__col-list']}>
                {column.links.map((link) => (
                  <li key={link} className={styles['footer__col-item']}>
                    <a href="#top" className={styles['footer__col-link']}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
