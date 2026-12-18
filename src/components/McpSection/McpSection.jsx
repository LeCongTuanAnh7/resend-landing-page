import React, { useState } from 'react';
import { Bot, Check, ChevronRight, Copy, Mail } from 'lucide-react';
import { MCP_AGENTS, MCP_EMAILS } from '../../data/landingData';
import styles from './McpSection.module.scss';

const MCP_URL = 'https://mcp.resend.com/mcp';

export function McpSection({ onOpenAuth }) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [tab, setTab] = useState('sending');

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(MCP_URL);
    } catch {
      // Clipboard fallback ignored
    }
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 1800);
  };

  const rows = MCP_EMAILS[tab];

  return (
    <section id="mcp" className={styles.mcp}>
      <div className={styles['mcp__inner']}>
        <h2 className={styles['mcp__title']}>
          Full email control
          <br />
          through MCP
        </h2>
        <p className={styles['mcp__subtitle']}>
          Connect any MCP client to Resend and let your agents manage your
          account.
        </p>

        <div className={styles['mcp__ctas']}>
          <button
            type="button"
            className={styles['mcp__primary-btn']}
            onClick={() => onOpenAuth?.('signup')}
          >
            <span>Connect your agent</span>
            <ChevronRight size={15} />
          </button>

          <button
            type="button"
            className={styles['mcp__endpoint-pill']}
            onClick={handleCopyUrl}
          >
            <span className={styles['mcp__endpoint-text']}>{MCP_URL}</span>
            {copiedUrl ? (
              <Check size={14} className={styles['mcp__copy-done']} />
            ) : (
              <Copy size={14} />
            )}
          </button>
        </div>

        <div className={styles['mcp__windows']}>
          <div className={styles['mcp__window']}>
            <div className={styles['mcp__window-bar']}>
              <div className={styles['mcp__window-dots']} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className={styles['mcp__window-title']}>
                <svg
                  width="18"
                  height="14"
                  viewBox="0 0 18 14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="3" y="1" width="12" height="9" rx="1" fill="#71717a" />
                  <rect x="1" y="4" width="2" height="4" fill="#71717a" />
                  <rect x="15" y="4" width="2" height="4" fill="#71717a" />
                  <rect x="5" y="4" width="2" height="2" fill="#09090b" />
                  <rect x="11" y="4" width="2" height="2" fill="#09090b" />
                  <rect x="4" y="10" width="2" height="3" fill="#71717a" />
                  <rect x="7" y="10" width="2" height="3" fill="#71717a" />
                  <rect x="10" y="10" width="2" height="3" fill="#71717a" />
                  <rect x="13" y="10" width="2" height="3" fill="#71717a" />
                </svg>
                <span>Claude Code</span>
              </span>
            </div>

            <div className={styles['mcp__terminal']}>
              <div className={styles['mcp__prompt-line']}>
                <span className={styles['mcp__prompt-carrot']}>&gt;</span>
                <span>Send a welcome email to anna@acme.com.</span>
              </div>

              <div className={styles['mcp__tool-call']}>
                <div className={styles['mcp__tool-header']}>
                  <Bot size={14} />
                  <span>resend · send-email</span>
                  <span className={styles['mcp__tool-status']}>200 OK</span>
                </div>
                <pre className={styles['mcp__tool-json']}>
                  {`{
  "from": "Acme <onboarding@resend.dev>",
  "to": ["anna@acme.com"],
  "subject": "Welcome to Acme — Getting Started",
  "id": "re_7f92c118_42e1_4a8b"
}`}
                </pre>
              </div>

              <p className={styles['mcp__agent-reply']}>
                Done! I sent the welcome email to <strong>anna@acme.com</strong>{' '}
                using your Resend MCP server.
              </p>
            </div>
          </div>

          <div className={styles['mcp__window']}>
            <div className={styles['mcp__window-bar']}>
              <div className={styles['mcp__window-left']}>
                <div className={styles['mcp__window-dots']} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className={styles['mcp__window-heading']}>Emails</span>
              </div>
              <div className={styles['mcp__toggle']} role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'sending'}
                  onClick={() => setTab('sending')}
                  className={`${styles['mcp__toggle-btn']} ${
                    tab === 'sending' ? styles['mcp__toggle-btn--active'] : ''
                  }`}
                >
                  Sending
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'receiving'}
                  onClick={() => setTab('receiving')}
                  className={`${styles['mcp__toggle-btn']} ${
                    tab === 'receiving' ? styles['mcp__toggle-btn--active'] : ''
                  }`}
                >
                  Receiving
                </button>
              </div>
            </div>

            <div className={styles['mcp__table-wrap']}>
              <table className={styles['mcp__table']}>
                <thead>
                  <tr>
                    <th>To</th>
                    <th>Status</th>
                    <th>Subject</th>
                    <th>Sent</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={`${tab}-${row.to}`}>
                      <td>
                        <span className={styles['mcp__recipient']}>
                          <span className={styles['mcp__mail-badge']}>
                            <Mail size={11} />
                          </span>
                          <span className={styles['mcp__cell-mono']}>
                            {row.to}
                          </span>
                        </span>
                      </td>
                      <td>
                        <span
                          className={`${styles['mcp__status']} ${
                            styles[`mcp__status--${row.variant}`]
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className={styles['mcp__cell-subject']}>
                        {row.subject}
                      </td>
                      <td className={styles['mcp__cell-muted']}>{row.sent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className={styles['mcp__agents']}>
          <span className={styles['mcp__agents-label']}>
            Works with any agent you use
          </span>
          <div className={styles['mcp__agents-list']}>
            {MCP_AGENTS.map((agent) => (
              <span key={agent} className={styles['mcp__agent-chip']}>
                {agent}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
