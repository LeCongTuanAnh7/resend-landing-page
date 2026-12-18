import React from 'react';
import styles from './FeaturedTestimonial.module.scss';

export function FeaturedTestimonial() {
  return (
    <section className={styles['featured-quote']}>
      <div className={styles['featured-quote__glow']} aria-hidden="true" />
      <div className={styles['featured-quote__inner']}>
        <div className={styles['featured-quote__badge']} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="12,3 22,20 2,20" />
          </svg>
        </div>

        <blockquote className={styles['featured-quote__text']}>
          Resend is transforming email for developers. Simple interface, easy
          integrations, handy templates. What else could we ask for.
        </blockquote>

        <div className={styles['featured-quote__author']}>
          <div className={styles['featured-quote__avatar']} aria-hidden="true">
            GR
          </div>
          <div className={styles['featured-quote__meta']}>
            <span className={styles['featured-quote__name']}>
              Guillermo Rauch
            </span>
            <span className={styles['featured-quote__role']}>
              CEO at Vercel
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
