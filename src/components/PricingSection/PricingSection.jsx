import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import styles from './PricingSection.module.scss';

const PLANS = [
  {
    name: 'Free',
    monthly: '$0',
    yearly: '$0',
    desc: 'For hobby projects and testing transactional emails.',
    features: [
      '3,000 emails / month',
      '100 emails / day',
      '1 custom domain',
      'Webhook & Test mode',
    ],
    featured: false,
  },
  {
    name: 'Pro',
    monthly: '$20',
    yearly: '$16',
    desc: 'For growing startups sending emails at scale.',
    features: [
      '50,000 emails / month',
      'No daily sending limit',
      'Unlimited custom domains',
      'Priority deliverability support',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    monthly: 'Custom',
    yearly: 'Custom',
    desc: 'Dedicated infrastructure and compliance for large teams.',
    features: [
      'Custom monthly volume',
      'Managed dedicated IPs',
      'SOC 2 Type II & BAA',
      'Dedicated Slack channel',
    ],
    featured: false,
  },
];

export function PricingSection({ onOpenAuth }) {
  const [billing, setBilling] = useState('monthly');

  return (
    <section id="pricing" className={styles.pricing}>
      <div className={styles['pricing__inner']}>
        <h2 className={styles['pricing__title']}>Simple, transparent pricing</h2>
        <p className={styles['pricing__subtitle']}>
          Start for free and scale effortlessly as your product grows.
        </p>

        <div className={styles['pricing__toggle']} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={billing === 'monthly'}
            onClick={() => setBilling('monthly')}
            className={`${styles['pricing__toggle-btn']} ${
              billing === 'monthly' ? styles['pricing__toggle-btn--active'] : ''
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={billing === 'yearly'}
            onClick={() => setBilling('yearly')}
            className={`${styles['pricing__toggle-btn']} ${
              billing === 'yearly' ? styles['pricing__toggle-btn--active'] : ''
            }`}
          >
            Yearly (-20%)
          </button>
        </div>

        <div className={styles['pricing__grid']}>
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`${styles['pricing__card']} ${
                plan.featured ? styles['pricing__card--featured'] : ''
              }`}
            >
              <div className={styles['pricing__card-head']}>
                <h3 className={styles['pricing__plan-name']}>{plan.name}</h3>
                {plan.featured && (
                  <span className={styles['pricing__badge']}>Popular</span>
                )}
              </div>

              <div className={styles['pricing__price']}>
                <strong className={styles['pricing__amount']}>
                  {billing === 'monthly' ? plan.monthly : plan.yearly}
                </strong>
                {plan.monthly !== 'Custom' && (
                  <span className={styles['pricing__period']}>/ month</span>
                )}
              </div>

              <p className={styles['pricing__plan-desc']}>{plan.desc}</p>

              <ul className={styles['pricing__features']}>
                {plan.features.map((feat) => (
                  <li key={feat} className={styles['pricing__feature-item']}>
                    <Check size={14} className={styles['pricing__check']} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`${styles['pricing__cta']} ${
                  plan.featured ? styles['pricing__cta--featured'] : ''
                }`}
                onClick={() => onOpenAuth?.('signup')}
              >
                <span>Get started</span>
                <ChevronRight size={14} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
