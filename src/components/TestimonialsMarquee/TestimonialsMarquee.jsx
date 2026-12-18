import React from 'react';
import { TESTIMONIALS_MARQUEE } from '../../data/landingData';
import styles from './TestimonialsMarquee.module.scss';

const COMPANY_COLORS = [
  '#84cc16',
  '#10b981',
  '#38bdf8',
  '#f472b6',
  '#ef4444',
  '#f59e0b',
  '#06b6d4',
  '#a78bfa',
  '#22c55e',
  '#eab308',
];

export function TestimonialsMarquee() {
  const loopItems = [...TESTIMONIALS_MARQUEE, ...TESTIMONIALS_MARQUEE];

  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles['testimonials__inner']}>
        <h2 className={styles['testimonials__title']}>Beyond expectations</h2>
        <p className={styles['testimonials__subtitle']}>
          Resend is driving remarkable developer experiences that enable success
          stories, empower businesses, and fuel growth across industries and
          individuals.
        </p>
      </div>

      <div className={styles['testimonials__viewport']}>
        <div className={styles['testimonials__track']}>
          {loopItems.map((item, idx) => {
            const accent = COMPANY_COLORS[idx % COMPANY_COLORS.length];
            return (
              <article
                key={`${item.company}-${idx}`}
                className={styles['testimonials__card']}
              >
                <p className={styles['testimonials__quote']}>
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className={styles['testimonials__author']}>
                  <div className={styles['testimonials__avatars']}>
                    <span
                      className={styles['testimonials__company-dot']}
                      style={{ backgroundColor: accent }}
                      aria-hidden="true"
                    >
                      {item.company.slice(0, 1)}
                    </span>
                    <span className={styles['testimonials__avatar']}>
                      {item.initials}
                    </span>
                  </div>
                  <div className={styles['testimonials__meta']}>
                    <span className={styles['testimonials__name']}>
                      {item.author}
                    </span>
                    <span className={styles['testimonials__role']}>
                      {item.role}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
