import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Clock,
  FlaskConical,
  MousePointerClick,
  Eye,
  Sparkles,
} from 'lucide-react';
import {
  INITIAL_TEST_LOGS,
  INITIAL_WEBHOOK_EVENTS,
  TEST_MODE_OPTIONS,
} from '../../data/landingData';
import styles from './DeveloperExperience.module.scss';

function EventIcon({ variant }) {
  switch (variant) {
    case 'emerald':
      return <CheckCircle2 size={15} />;
    case 'crimson':
    case 'amber':
      return <AlertTriangle size={15} />;
    case 'sky':
      return <Eye size={15} />;
    case 'violet':
      return <MousePointerClick size={15} />;
    default:
      return <CheckCircle2 size={15} />;
  }
}

export function DeveloperExperience() {
  const [selectedTestId, setSelectedTestId] = useState('delivered');
  const [logs, setLogs] = useState(INITIAL_TEST_LOGS);
  const [webhooks, setWebhooks] = useState(INITIAL_WEBHOOK_EVENTS);

  const selectedScenario =
    TEST_MODE_OPTIONS.find((item) => item.id === selectedTestId) ||
    TEST_MODE_OPTIONS[0];

  const handleSendTest = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const rand = Math.random().toString(16).slice(2, 10);

    setLogs((prev) => [
      {
        id: `re_${rand}_${hh}${mm}_4d7a`,
        status: selectedScenario.status,
        variant: selectedScenario.variant,
        code: selectedScenario.code,
        to: selectedScenario.address,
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
        to: 'olivia@gmail.com',
        subject: 'Hello world',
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
        time: `Dec 18 ${hh}:${mm}:${ss}`,
        ...next,
      },
      ...prev.slice(0, 3),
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
            always wished we had — one that <em>just works.</em>
          </p>
        </div>

        <div className={styles['dx__grid']}>
          <article className={styles['dx__card']}>
            <div className={styles['dx__preview']}>
              <div className={styles['dx__pill-bar']}>
                <span
                  className={`${styles['dx__pill']} ${
                    styles[`dx__pill--${selectedScenario.variant}`]
                  }`}
                >
                  {selectedScenario.status}
                </span>

                <select
                  aria-label="Select test mode"
                  value={selectedTestId}
                  onChange={(e) => setSelectedTestId(e.target.value)}
                  className={styles['dx__select']}
                >
                  {TEST_MODE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.address}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={handleSendTest}
                  className={styles['dx__send-btn']}
                >
                  <FlaskConical size={13} />
                  <span>Send</span>
                </button>
              </div>

              <div className={styles['dx__logs']}>
                {logs.map((entry) => (
                  <div key={entry.id} className={styles['dx__log-row']}>
                    <span className={styles['dx__log-code']}>
                      {entry.code}: &#123; &quot;id&quot;: &quot;{entry.id}&quot; &#125;
                    </span>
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
                  Event timeline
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
                  <div key={item.id} className={styles['dx__timeline-row']}>
                    <div className={styles['dx__timeline-rail']}>
                      <span
                        className={`${styles['dx__node']} ${
                          styles[`dx__node--${item.variant}`]
                        }`}
                      >
                        <EventIcon variant={item.variant} />
                      </span>
                      <span className={styles['dx__connector']} />
                    </div>

                    <div className={styles['dx__event-card']}>
                      <div className={styles['dx__event-top']}>
                        <span
                          className={`${styles['dx__pill']} ${
                            styles[`dx__pill--${item.variant}`]
                          }`}
                        >
                          {item.event}
                        </span>
                        <span className={styles['dx__event-time']}>
                          <Clock size={12} />
                          <span>{item.time}</span>
                        </span>
                      </div>

                      <div className={styles['dx__event-line']}>
                        <span>to</span>
                        <span className={styles['dx__chip']}>{item.to}</span>
                        <span>with subject</span>
                        <span className={styles['dx__chip']}>
                          {item.subject}
                        </span>
                      </div>

                      <div className={styles['dx__event-line']}>
                        <span>on agent</span>
                        <span className={styles['dx__chip']}>{item.client}</span>
                        <span>running on</span>
                        <span className={styles['dx__chip']}>{item.os}</span>
                      </div>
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
