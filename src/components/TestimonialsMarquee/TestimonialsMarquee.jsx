import React from 'react';
import { TESTIMONIALS_MARQUEE } from '../../data/landingData';
import styles from './TestimonialsMarquee.module.scss';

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
          {loopItems.map((item, idx) => (
            <article
              key={`${item.company}-${idx}`}
              className={styles['testimonials__card']}
            >
              <span className={styles['testimonials__company']}>
                {item.company}
              </span>
              <p className={styles['testimonials__quote']}>
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className={styles['testimonials__author']}>
                <span className={styles['testimonials__avatar']}>
                  {item.initials}
                </span>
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
          ))}
        </div>
      </div>
    </section>
  );
}
