import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/landingData';
import styles from './Navbar.module.scss';

export function Navbar({ onOpenAuth }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleNavClick = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles['navbar__inner']}>
        <a
          href="#top"
          className={styles['navbar__brand']}
          aria-label="Resend home"
        >
          <svg
            width="82"
            height="20"
            viewBox="0 0 96 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 4.5H11.5C14.7 4.5 16.6 6.2 16.6 8.9C16.6 11.2 15.1 12.8 12.8 13.2L17 19.5H13.4L9.7 13.7H6.2V19.5H3V4.5ZM6.2 11.1H11.1C12.5 11.1 13.4 10.3 13.4 9C13.4 7.7 12.5 7 11.1 7H6.2V11.1Z"
              fill="currentColor"
            />
            <line x1="1" y1="13" x2="10" y2="4" stroke="#000000" strokeWidth="1.4" />
            <text
              x="18.5"
              y="19.3"
              fill="currentColor"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              fontSize="16.5"
              fontWeight="700"
              letterSpacing="-0.5"
            >
              esend
            </text>
          </svg>
        </a>

        <nav className={styles['navbar__nav']} aria-label="Primary navigation">
          <ul className={styles['navbar__list']}>
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown);
              const isOpen = openDropdown === item.label;
              return (
                <li
                  key={item.label}
                  className={styles['navbar__item']}
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  <a
                    href={item.href}
                    className={styles['navbar__link']}
                    onClick={() => setOpenDropdown(null)}
                  >
                    <span>{item.label}</span>
                    {hasDropdown && (
                      <ChevronDown
                        size={13}
                        className={`${styles['navbar__chevron']} ${
                          isOpen ? styles['navbar__chevron--rotated'] : ''
                        }`}
                      />
                    )}
                  </a>

                  {hasDropdown && isOpen && (
                    <div className={styles['navbar__dropdown']}>
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.title}
                          href={item.href}
                          className={styles['navbar__dropdown-item']}
                          onClick={handleNavClick}
                        >
                          <span className={styles['navbar__dropdown-title']}>
                            {sub.title}
                          </span>
                          <span className={styles['navbar__dropdown-desc']}>
                            {sub.desc}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles['navbar__actions']}>
          <button
            type="button"
            className={styles['navbar__login-btn']}
            onClick={() => onOpenAuth('login')}
          >
            Log in
          </button>
          <button
            type="button"
            className={styles['navbar__cta-btn']}
            onClick={() => onOpenAuth('signup')}
          >
            <span>Get started</span>
          </button>
        </div>

        <button
          type="button"
          className={styles['navbar__hamburger']}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className={styles['navbar__mobile-drawer']}>
          <ul className={styles['navbar__mobile-list']}>
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className={styles['navbar__mobile-item']}>
                <a
                  href={item.href}
                  className={styles['navbar__mobile-link']}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles['navbar__mobile-actions']}>
            <button
              type="button"
              className={styles['navbar__mobile-login']}
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('login');
              }}
            >
              Log in
            </button>
            <button
              type="button"
              className={styles['navbar__cta-btn']}
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('signup');
              }}
            >
              <span>Get started</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
