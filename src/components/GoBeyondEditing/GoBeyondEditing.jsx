import React, { useState } from 'react';
import { ChevronRight, Users } from 'lucide-react';
import { BEYOND_CONTACTS } from '../../data/landingData';
import styles from './GoBeyondEditing.module.scss';

export function GoBeyondEditing() {
  const [contactTab, setContactTab] = useState('ALL CONTACTS');

  const contactList =
    contactTab === 'UNSUBSCRIBED'
      ? BEYOND_CONTACTS.unsubscribed
      : BEYOND_CONTACTS.all;

  return (
    <section id="beyond" className={styles.beyond}>
      <div className={styles['beyond__inner']}>
        <div className={styles['beyond__header']}>
          <h2 className={styles['beyond__title']}>Go beyond editing</h2>
          <p className={styles['beyond__subtitle']}>
            Group and control your contacts in a simple and intuitive way.
            Straightforward analytics and reporting tools that will help you
            send better emails.
          </p>
        </div>

        <div className={styles['beyond__grid']}>
          <article className={styles['beyond__card']}>
            <div className={styles['beyond__preview']}>
              <div className={styles['beyond__audience-bar']}>
                <div className={styles['beyond__audience-title']}>
                  <Users size={15} />
                  <span>Audience · Newsletter subscribers</span>
                </div>
                <span className={styles['beyond__audience-count']}>
                  3,284 contacts
                </span>
              </div>

              <div className={styles['beyond__tabs']} role="tablist">
                {['ALL CONTACTS', 'UNSUBSCRIBED', 'METRICS'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={contactTab === tab}
                    onClick={() => setContactTab(tab)}
                    className={`${styles['beyond__tab']} ${
                      contactTab === tab ? styles['beyond__tab--active'] : ''
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {contactTab === 'METRICS' ? (
                <div className={styles['beyond__contact-metrics']}>
                  <div className={styles['beyond__mini-stat']}>
                    <span>Active Growth (30d)</span>
                    <strong>+18.4%</strong>
                  </div>
                  <div className={styles['beyond__mini-stat']}>
                    <span>Bounce Suppression</span>
                    <strong>0.2%</strong>
                  </div>
                </div>
              ) : (
                <div className={styles['beyond__contact-list']}>
                  {contactList.map((person) => (
                    <div
                      key={person.email}
                      className={styles['beyond__contact-row']}
                    >
                      <div className={styles['beyond__contact-info']}>
                        <span className={styles['beyond__contact-name']}>
                          {person.name}
                        </span>
                        <span className={styles['beyond__contact-email']}>
                          {person.email}
                        </span>
                      </div>
                      <span className={styles['beyond__contact-plan']}>
                        {person.plan}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className={styles['beyond__card-body']}>
              <h3 className={styles['beyond__card-title']}>
                Contact management
              </h3>
              <p className={styles['beyond__card-desc']}>
                Import your list in minutes, regardless the size of your
                audience. Get full visibility of each contact and their personal
                attributes.
              </p>
              <a href="#dashboard" className={styles['beyond__card-link']}>
                <span>Learn more</span>
                <ChevronRight size={14} />
              </a>
            </div>
          </article>

          <article className={styles['beyond__card']}>
            <div className={styles['beyond__preview']}>
              <div className={styles['beyond__metrics-grid']}>
                <div
                  className={`${styles['beyond__metric-box']} ${styles['beyond__metric-box--emerald']}`}
                >
                  <span className={styles['beyond__metric-label']}>
                    DELIVERABILITY
                  </span>
                  <strong className={styles['beyond__metric-value']}>98%</strong>
                  <span className={styles['beyond__metric-sub']}>
                    Delivered: 3,204
                  </span>
                  <div className={styles['beyond__bars']} aria-hidden="true">
                    <span style={{ height: '55%' }} />
                    <span style={{ height: '72%' }} />
                    <span style={{ height: '68%' }} />
                    <span style={{ height: '84%' }} />
                    <span style={{ height: '94%' }} />
                    <span style={{ height: '98%' }} />
                  </div>
                </div>

                <div className={styles['beyond__metric-box']}>
                  <span className={styles['beyond__metric-label']}>
                    ENGAGEMENT
                  </span>
                  <strong className={styles['beyond__metric-value']}>41%</strong>
                  <span className={styles['beyond__metric-sub']}>Opened</span>
                  <div className={styles['beyond__bars']} aria-hidden="true">
                    <span style={{ height: '32%' }} />
                    <span style={{ height: '48%' }} />
                    <span style={{ height: '44%' }} />
                    <span style={{ height: '56%' }} />
                    <span style={{ height: '62%' }} />
                    <span style={{ height: '70%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className={styles['beyond__card-body']}>
              <h3 className={styles['beyond__card-title']}>
                Broadcast analytics
              </h3>
              <p className={styles['beyond__card-desc']}>
                Unlock powerful insights and understand exactly how your
                audience is interacting with your broadcast emails.
              </p>
              <a href="#dashboard" className={styles['beyond__card-link']}>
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
