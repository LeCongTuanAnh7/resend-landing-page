import React, { useState } from 'react';
import { BarChart3, CheckCircle2, Globe, Mail, ShieldCheck, Users } from 'lucide-react';
import { DASHBOARD_TABS } from '../../data/landingData';
import styles from './DashboardShowcase.module.scss';

export function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState('analytics');

  return (
    <section id="dashboard" className={styles.dashboard}>
      <div className={styles['dashboard__inner']}>
        <div className={styles['dashboard__icon-tile']} aria-hidden="true">
          <Globe size={26} />
        </div>

        <h2 className={styles['dashboard__title']}>Everything in your control</h2>
        <p className={styles['dashboard__subtitle']}>
          All the features you need to manage your email sending, troubleshoot
          with detailed logs, and protect your domain reputation – without the
          friction.
        </p>

        <div className={styles['dashboard__tabs']} role="tablist">
          {DASHBOARD_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`${styles['dashboard__tab-card']} ${
                  isActive ? styles['dashboard__tab-card--active'] : ''
                }`}
              >
                <span className={styles['dashboard__tab-title']}>
                  {tab.title}
                </span>
                <span className={styles['dashboard__tab-desc']}>
                  {tab.desc}
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles['dashboard__panel']} role="tabpanel">
          <aside className={styles['dashboard__sidebar']}>
            <div className={styles['dashboard__workspace']}>
              <span className={styles['dashboard__workspace-dot']} />
              <span>Resend Pro</span>
            </div>
            <ul className={styles['dashboard__nav']}>
              <li
                className={`${styles['dashboard__nav-item']} ${
                  activeTab === 'visibility'
                    ? styles['dashboard__nav-item--active']
                    : ''
                }`}
              >
                <Mail size={14} />
                <span>Emails</span>
              </li>
              <li
                className={`${styles['dashboard__nav-item']} ${
                  activeTab === 'analytics'
                    ? styles['dashboard__nav-item--active']
                    : ''
                }`}
              >
                <BarChart3 size={14} />
                <span>Metrics</span>
              </li>
              <li className={styles['dashboard__nav-item']}>
                <Users size={14} />
                <span>Audiences</span>
              </li>
              <li
                className={`${styles['dashboard__nav-item']} ${
                  activeTab === 'authentication'
                    ? styles['dashboard__nav-item--active']
                    : ''
                }`}
              >
                <ShieldCheck size={14} />
                <span>Domains</span>
              </li>
            </ul>
          </aside>

          <div className={styles['dashboard__content']}>
            {activeTab === 'analytics' && (
              <>
                <div className={styles['dashboard__kpi-row']}>
                  <div className={styles['dashboard__kpi']}>
                    <span className={styles['dashboard__kpi-label']}>
                      DELIVERABILITY
                    </span>
                    <strong className={styles['dashboard__kpi-val']}>99.4%</strong>
                  </div>
                  <div className={styles['dashboard__kpi']}>
                    <span className={styles['dashboard__kpi-label']}>
                      REPUTATION
                    </span>
                    <strong className={styles['dashboard__kpi-val']}>99 / 100</strong>
                  </div>
                  <div className={styles['dashboard__kpi']}>
                    <span className={styles['dashboard__kpi-label']}>
                      ENGAGEMENT
                    </span>
                    <strong className={styles['dashboard__kpi-val']}>46.8%</strong>
                  </div>
                </div>

                <div className={styles['dashboard__chart-box']}>
                  <div className={styles['dashboard__chart-head']}>
                    <span>Delivery Volume (Last 14 days)</span>
                    <span className={styles['dashboard__chart-badge']}>
                      +12.4%
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 600 130"
                    className={styles['dashboard__svg']}
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="emeraldArea"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,105 C60,92 100,88 150,74 C210,58 250,78 310,52 C370,26 430,44 490,22 C540,8 575,18 600,12 L600,130 L0,130 Z"
                      fill="url(#emeraldArea)"
                    />
                    <path
                      d="M0,105 C60,92 100,88 150,74 C210,58 250,78 310,52 C370,26 430,44 490,22 C540,8 575,18 600,12"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </>
            )}

            {activeTab === 'visibility' && (
              <div className={styles['dashboard__list']}>
                {[
                  {
                    id: 're_01j9f82a',
                    to: 'sarah@vercel.com',
                    status: '200 OK · Delivered',
                    latency: '42ms',
                  },
                  {
                    id: 're_01j9f81c',
                    to: 'dev@raycast.com',
                    status: '200 OK · Opened',
                    latency: '38ms',
                  },
                  {
                    id: 're_01j9f809',
                    to: 'team@supabase.io',
                    status: '200 OK · Clicked',
                    latency: '51ms',
                  },
                ].map((log) => (
                  <div key={log.id} className={styles['dashboard__list-row']}>
                    <span className={styles['dashboard__mono']}>{log.id}</span>
                    <span>{log.to}</span>
                    <span className={styles['dashboard__ok']}>{log.status}</span>
                    <span className={styles['dashboard__muted']}>
                      {log.latency}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'authentication' && (
              <div className={styles['dashboard__list']}>
                {[
                  { record: 'DKIM (resend._domainkey)', value: 'Verified · 2048-bit RSA' },
                  { record: 'SPF (TXT @)', value: 'Verified · include:amazonses.com' },
                  { record: 'DMARC (_dmarc)', value: 'Verified · p=quarantine; pct=100' },
                ].map((dns) => (
                  <div key={dns.record} className={styles['dashboard__list-row']}>
                    <span className={styles['dashboard__mono']}>{dns.record}</span>
                    <span className={styles['dashboard__muted']}>{dns.value}</span>
                    <span className={styles['dashboard__ok']}>
                      <CheckCircle2 size={14} />
                      <span>Active</span>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
