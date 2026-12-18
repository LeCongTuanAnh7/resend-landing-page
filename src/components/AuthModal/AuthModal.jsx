import React, { useState } from 'react';
import { Check, ChevronRight, X } from 'lucide-react';
import styles from './AuthModal.module.scss';

export function AuthModal({ mode, onClose, onSwitchMode }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isSignup = mode === 'signup';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className={styles['auth-modal']}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className={styles['auth-modal__backdrop']}
        onClick={onClose}
        aria-hidden="true"
      />
      <div className={styles['auth-modal__dialog']}>
        <button
          type="button"
          className={styles['auth-modal__close']}
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className={styles['auth-modal__header']}>
          <span className={styles['auth-modal__eyebrow']}>Resend Cloud</span>
          <h2 id="auth-modal-title" className={styles['auth-modal__title']}>
            {isSignup ? 'Create your Resend account' : 'Log in to Resend'}
          </h2>
          <p className={styles['auth-modal__subtitle']}>
            {isSignup
              ? 'Start sending 3,000 free transactional emails per month.'
              : 'Welcome back. Enter your email to continue to your workspace.'}
          </p>
        </div>

        {submitted ? (
          <div className={styles['auth-modal__success']}>
            <div className={styles['auth-modal__success-icon']}>
              <Check size={20} />
            </div>
            <p className={styles['auth-modal__success-text']}>
              Magic link prepared for <strong>{email}</strong> (interactive demo preview).
            </p>
            <button
              type="button"
              className={styles['auth-modal__submit']}
              onClick={onClose}
            >
              <span>Back to landing page</span>
            </button>
          </div>
        ) : (
          <form className={styles['auth-modal__form']} onSubmit={handleSubmit}>
            <label className={styles['auth-modal__label']}>
              <span>Work email</span>
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles['auth-modal__input']}
              />
            </label>
            <button type="submit" className={styles['auth-modal__submit']}>
              <span>{isSignup ? 'Get started' : 'Continue with email'}</span>
              <ChevronRight size={15} />
            </button>
          </form>
        )}

        <div className={styles['auth-modal__footer']}>
          <span>
            {isSignup ? 'Already have an account?' : 'New to Resend?'}
          </span>
          <button
            type="button"
            className={styles['auth-modal__switch']}
            onClick={() => {
              setSubmitted(false);
              onSwitchMode(isSignup ? 'login' : 'signup');
            }}
          >
            {isSignup ? 'Log in' : 'Create account'}
          </button>
        </div>
      </div>
    </div>
  );
}
