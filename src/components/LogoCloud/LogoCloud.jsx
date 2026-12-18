import React from 'react';
import { ChevronRight } from 'lucide-react';
import { TRUST_COMPANIES } from '../../data/landingData';
import styles from './LogoCloud.module.scss';

function BrandMark({ companyKey, name }) {
  switch (companyKey) {
    case 'warner':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C7 2 4 6.5 4 12s3 10 8 10 8-4.5 8-10S17 2 12 2zm0 17.6c-3.4 0-5.6-3.4-5.6-7.6S8.6 4.4 12 4.4s5.6 3.4 5.6 7.6-2.2 7.6-5.6 7.6z" />
          </svg>
          <span>WB</span>
        </span>
      );
    case 'max':
      return <span className={styles['logo-cloud__wordmark-bold']}>max</span>;
    case 'raycast':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M5 14.5L3 12.5 12.5 3 14.5 5 5 14.5zm4.5 4.5L7.5 17 17 7.5 19 9.5 9.5 19zm5 2l-2-2 6.5-6.5 2 2-6.5 6.5z" />
          </svg>
          <span>Raycast</span>
        </span>
      );
    case 'mistral':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="3" y="4" width="4" height="4" />
            <rect x="17" y="4" width="4" height="4" />
            <rect x="3" y="9" width="8" height="4" />
            <rect x="13" y="9" width="8" height="4" />
            <rect x="3" y="14" width="18" height="4" />
          </svg>
          <span>MISTRAL AI</span>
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
    case 'supabase':
      return (
        <span className={styles['logo-cloud__wordmark']}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.5 3L5 14h7l-1.5 7L19 10h-7l1.5-7z" />
          </svg>
          <span>supabase</span>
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
    default:
      return <span className={styles['logo-cloud__wordmark']}>{name}</span>;
  }
}

export function LogoCloud() {
  return (
    <section className={styles['logo-cloud']}>
      <div className={styles['logo-cloud__divider']} aria-hidden="true" />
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
