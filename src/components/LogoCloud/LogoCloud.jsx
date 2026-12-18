import React from 'react';
import { ChevronRight } from 'lucide-react';
import { TRUST_COMPANIES } from '../../data/landingData';
import styles from './LogoCloud.module.scss';

function BrandMark({ companyKey, name }) {
  switch (companyKey) {
    case 'warner':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="22" height="20" viewBox="0 0 28 24" fill="currentColor" aria-hidden="true">
            <path d="M14 2C8 2 4 5.2 4 10.5C4 16.5 9.5 20.5 14 22C18.5 20.5 24 16.5 24 10.5C24 5.2 20 2 14 2ZM14 4.2C18.4 4.2 21.6 6.6 21.6 10.5C21.6 15.1 17.5 18.4 14 19.7C10.5 18.4 6.4 15.1 6.4 10.5C6.4 6.6 9.6 4.2 14 4.2ZM8.5 8.5L10.3 15.5H12.1L13.4 11L14.7 15.5H16.5L18.3 8.5H16.6L15.6 12.9L14.3 8.5H12.5L11.2 12.9L10.2 8.5H8.5Z" />
          </svg>
          <span className={styles['logo-cloud__caps']}>WARNER BROS.</span>
        </span>
      );
    case 'max':
      return <span className={styles['logo-cloud__wordmark-bold']}>max</span>;
    case 'raycast':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M5.2 13.8L3 11.6L11.6 3L13.8 5.2L5.2 13.8ZM8.9 17.5L6.7 15.3L15.3 6.7L17.5 8.9L8.9 17.5ZM12.8 21L10.6 18.8L18.8 10.6L21 12.8L12.8 21Z" />
          </svg>
          <span>Raycast</span>
        </span>
      );
    case 'mistral':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="20" height="16" viewBox="0 0 24 18" fill="currentColor" aria-hidden="true">
            <rect x="2" y="2" width="4" height="4" />
            <rect x="18" y="2" width="4" height="4" />
            <rect x="2" y="6" width="8" height="4" />
            <rect x="14" y="6" width="8" height="4" />
            <rect x="2" y="10" width="20" height="4" />
            <rect x="2" y="14" width="4" height="3" />
            <rect x="10" y="14" width="4" height="3" />
            <rect x="18" y="14" width="4" height="3" />
          </svg>
          <span className={styles['logo-cloud__caps']}>MISTRAL AI_</span>
        </span>
      );
    case 'replit':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="16" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="4" y="3" width="8" height="6" rx="1.5" />
            <rect x="12" y="9" width="8" height="6" rx="1.5" />
            <rect x="4" y="15" width="8" height="6" rx="1.5" />
          </svg>
          <span>replit</span>
        </span>
      );
    case 'anghami':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          </svg>
          <span>anghami</span>
        </span>
      );
    case 'gumroad':
      return (
        <span className={styles['logo-cloud__caps-wide']}>GUMROAD</span>
      );
    case 'decathlon':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 16C3 10.5 7.5 6 13 6H21V18H13C7.5 18 3 16 3 16Z" fillOpacity="0.88" />
          </svg>
          <span className={styles['logo-cloud__caps']}>DECATHLON</span>
        </span>
      );
    case 'supabase':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.5 3L5 14h7l-1.5 7L19 10h-7l1.5-7z" />
          </svg>
          <span>supabase</span>
        </span>
      );
    case 'leap':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true">
            <rect x="4" y="4" width="10" height="10" rx="2" />
            <rect x="10" y="10" width="10" height="10" rx="2" />
          </svg>
          <span>Leap</span>
        </span>
      );
    case 'payload':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <polygon points="12,7 16,9.5 16,14.5 12,17 8,14.5 8,9.5" />
          </svg>
          <span>Payload</span>
        </span>
      );
    case 'paper':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="2.1" />
            <rect x="7" y="8" width="5" height="5" rx="1" />
          </svg>
          <span>Paper</span>
        </span>
      );
    default:
      return <span className={styles['logo-cloud__wordmark']}>{name}</span>;
  }
}

export function LogoCloud() {
  return (
    <section className={styles['logo-cloud']}>
      <div className={styles['logo-cloud__arch']} aria-hidden="true" />
      <div className={styles['logo-cloud__inner']}>
        <p className={styles['logo-cloud__intro']}>
          Companies of all sizes trust Resend
          <br />
          to deliver their most important emails.
        </p>

        <div className={styles['logo-cloud__grid']}>
          {TRUST_COMPANIES.map((company) => (
            <div key={company.key} className={styles['logo-cloud__item']}>
              <BrandMark companyKey={company.key} name={company.name} />
            </div>
          ))}
        </div>

        <a href="#deliverability" className={styles['logo-cloud__cta']}>
          <span>Explore Enterprise</span>
          <ChevronRight size={14} />
        </a>
      </div>
    </section>
  );
}
