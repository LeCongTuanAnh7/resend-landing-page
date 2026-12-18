import React, { useState } from 'react';
import { ChevronRight, Send, Sparkles } from 'lucide-react';
import {
  INITIAL_TEST_LOGS,
  INITIAL_WEBHOOK_EVENTS,
  TEST_MODE_OPTIONS,
} from '../../data/landingData';
import styles from './DeveloperExperience.module.scss';

export function DeveloperExperience() {
  const [selectedTestId, setSelectedTestId] = useState('delivered');
  const [logs, setLogs] = useState(INITIAL_TEST_LOGS);
  const [webhooks, setWebhooks] = useState(INITIAL_WEBHOOK_EVENTS);

  const handleSendTest = () => {
    const scenario = TEST_MODE_OPTIONS.find((item) => item.id === selectedTestId);
    if (!scenario) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const rand = Math.random().toString(16).slice(2, 10);

    setLogs((prev) => [
      {
        id: `re_${rand}_${hh}${mm}`,
        status: scenario.status,
        variant: scenario.variant,
        code: scenario.code,
        to: scenario.address,
        time: `${hh}:${mm}:${ss}`,
      },
      ...prev.slice(0, 4),
    ]);
  };

  const handleSimulateWebhook = () => {
    const pool = [
      {
        event: 'Delivered',
        variant: 'emerald',
        to: 'alex@vercel.com',
        subject: 'Deployment succeeded',
        client: 'Gmail',
        os: 'macOS',
      },
      {
        event: 'Opened',
        variant: 'sky',
        to: 'nina@stripe.com',
        subject: 'Monthly usage summary',
        client: 'Spark',
        os: 'macOS',
      },
      {
        event: 'Clicked',
        variant: 'violet',
        to: 'dev@raycast.com',
        subject: 'New API key created',
        client: 'Outlook',
        os: 'Windows',
      },
    ];
    const next = pool[Math.floor(Math.random() * pool.length)];
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    setWebhooks((prev) => [
      {
        id: Date.now(),
        time: `Today ${hh}:${mm}:${ss}`,
        ...next,
      },
      ...prev.slice(0, 4),
    ]);
  };

  return (
    <section id="dx" className={styles.dx}>
      <div className={styles['dx__inner']}>
        <div className={styles['dx__header']}>
          <h2 className={styles['dx__title']}>
            First-class
            <br />
            developer experience
          </h2>
          <p className={styles['dx__subtitle']}>
            We are a team of engineers who love building tools for other
            engineers. Our goal is to create the email platform we&apos;ve
            always wished we had — one that just works.
          </p>
        </div>

        <div className={styles['dx__grid']}>
          <article className={styles['dx__card']}>
            <div className={styles['dx__preview']}>
              <div className={styles['dx__controls']}>
                <select
                  aria-label="Select test mode"
                  value={selectedTestId}
                  onChange={(e) => setSelectedTestId(e.target.value)}
                  className={styles['dx__select']}
                >
                  {TEST_MODE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleSendTest}
                  className={styles['dx__send-btn']}
                >
                  <Send size={13} />
                  <span>Send</span>
                </button>
              </div>

              <div className={styles['dx__logs']}>
                {logs.map((entry) => (
                  <div key={entry.id} className={styles['dx__log-row']}>
                    <span
                      className={`${styles['dx__pill']} ${
                        styles[`dx__pill--${entry.variant}`]
                      }`}
                    >
                      {entry.status}
                    </span>
                    <span className={styles['dx__log-code']}>
                      {entry.code}: &#123; &quot;id&quot;: &quot;{entry.id}&quot; &#125;
                    </span>
                    <span className={styles['dx__log-time']}>{entry.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles['dx__card-body']}>
              <h3 className={styles['dx__card-title']}>Test mode</h3>
              <p className={styles['dx__card-desc']}>
                Simulate events and experiment with our API without the risk of
                accidentally sending real emails to real people.
              </p>
              <a href="#integrate" className={styles['dx__card-link']}>
                <span>Learn more</span>
                <ChevronRight size={14} />
              </a>
            </div>
          </article>

          <article className={styles['dx__card']}>
            <div className={styles['dx__preview']}>
              <div className={styles['dx__webhook-bar']}>
                <span className={styles['dx__webhook-heading']}>
                  Live Webhook Stream
                </span>
                <button
                  type="button"
                  className={styles['dx__sim-btn']}
                  onClick={handleSimulateWebhook}
                >
                  <Sparkles size={12} />
                  <span>Simulate event</span>
                </button>
              </div>

              <div className={styles['dx__timeline']}>
                {webhooks.map((item) => (
                  <div key={item.id} className={styles['dx__event-card']}>
                    <div className={styles['dx__event-top']}>
                      <span
                        className={`${styles['dx__pill']} ${
                          styles[`dx__pill--${item.variant}`]
                        }`}
                      >
                        {item.event}
                      </span>
                      <span className={styles['dx__event-time']}>
                        {item.time}
                      </span>
                    </div>
                    <div className={styles['dx__event-meta']}>
                      <span className={styles['dx__chip']}>{item.to}</span>
                      <span className={styles['dx__event-subject']}>
                        {item.subject}
                      </span>
                    </div>
                    <div className={styles['dx__event-device']}>
                      <span>{item.client}</span>
                      <span>·</span>
                      <span>{item.os}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles['dx__card-body']}>
              <h3 className={styles['dx__card-title']}>Modular webhooks</h3>
              <p className={styles['dx__card-desc']}>
                Receive real-time notifications directly to your server. Every
                time an email is delivered, opened, bounces, or a link is
                clicked.
              </p>
              <a href="#dashboard" className={styles['dx__card-link']}>
                <span>Learn more</span>
                <ChevronRight size={14} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
