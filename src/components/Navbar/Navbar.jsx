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
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={styles['navbar__brand-mark']}
          >
            <path
              d="M4 4H14.2C17.8 4 20 6.1 20 9.2C20 11.9 18.2 13.7 15.6 14.2L20.5 20H15.8L11.5 14.5H8V20H4V4ZM8 11.2H13.6C15.1 11.2 16 10.4 16 9.2C16 7.9 15.1 7.2 13.6 7.2H8V11.2Z"
              fill="currentColor"
            />
          </svg>
          <span className={styles['navbar__brand-text']}>Resend</span>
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
            <ChevronRight size={14} />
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
