import React from 'react';
import {
  Activity,
  BadgeCheck,
  CheckCircle2,
  Filter,
  Layers,
  Lock,
  Server,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { DELIVERABILITY_FEATURES } from '../../data/landingData';
import styles from './DeliverabilityGrid.module.scss';

const ICON_MAP = {
  shield: ShieldAlert,
  zap: Zap,
  badge: BadgeCheck,
  server: Server,
  filter: Filter,
  activity: Activity,
  check: CheckCircle2,
  layers: Layers,
  lock: Lock,
};

function renderWithTooltips(text, terms) {
  if (!terms || terms.length === 0) return text;
  const regex = new RegExp(`(${terms.join('|')})`, 'g');
  return text.split(regex).map((part, idx) =>
    terms.includes(part) ? (
      <span
        key={idx}
        className={styles['deliverability__term']}
        title={`${part} authentication & compliance`}
      >
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function DeliverabilityGrid() {
  return (
    <section id="deliverability" className={styles.deliverability}>
      <div className={styles['deliverability__inner']}>
        <h2 className={styles['deliverability__title']}>
          Reach humans,
          <br />
          not spam folders
        </h2>

        <div className={styles['deliverability__grid']}>
          {DELIVERABILITY_FEATURES.map((item) => {
            const Icon = ICON_MAP[item.icon] || ShieldAlert;
            return (
              <article key={item.title} className={styles['deliverability__card']}>
                <div className={styles['deliverability__icon']}>
                  <Icon size={18} />
                </div>
                <h3 className={styles['deliverability__card-title']}>
                  {item.title}
                </h3>
                <p className={styles['deliverability__card-desc']}>
                  {renderWithTooltips(item.desc, item.terms)}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
