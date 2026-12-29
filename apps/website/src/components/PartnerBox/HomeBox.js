import React from 'react';
import clsx from 'clsx';
import { homeBox, words } from './boxes';
import { Partner, WaitlistButton } from './parts';
import styles from './home.module.css';

function Dot({ fill, d }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="10"
        fill={fill}
        stroke="#211f33"
        strokeWidth="2.2"
      />
      <path
        d={d}
        stroke="#211f33"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Insider() {
  return (
    <svg viewBox="-4 -4 82 78" fill="none" aria-hidden="true">
      <rect x="5" y="5" width="66" height="62" rx="6" fill="#211f33" />
      <g
        stroke="#211f33"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round">
        <rect width="66" height="62" rx="6" fill="#fffbe9" />
        <path d="M9 61c1-12 11-17 24-17s23 5 24 17" fill="#7263e9" />
        <circle cx="33" cy="27" r="16.5" fill="#ffe8cf" />
        <circle cx="33" cy="6.5" r="6" fill="#8a5a3c" />
        <path
          d="M15.5 29C11 6 55 4 50.5 29c-1-9-7-14-17.5-14s-16 5-17.5 14z"
          fill="#8a5a3c"
        />
        <path d="M27 28v1M39 28v1" strokeWidth="3.8" />
        <path d="M27.5 35c2 5 9 5 11 0z" fill="#fff" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

function Arrow() {
  return (
    <svg
      className={styles.arrow}
      viewBox="0 0 90 70"
      fill="none"
      aria-hidden="true">
      <g stroke="#7664e8" strokeWidth="3.4" strokeLinecap="round">
        <path d="M10 4c-4 34 18 52 62 50" strokeDasharray="7 8" />
        <path d="m62 43 13 11-13 10" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export default function HomeBox({ link }) {
  return (
    <div className={styles.inner}>
      <div>
        <Partner styles={styles} />
        <p className={styles.headline}>{homeBox.headline}</p>
        <p className={styles.copy}>{homeBox.copy}</p>
        <div className={styles.action}>
          <WaitlistButton styles={styles} link={link} />
          <p className={styles.footnote}>{homeBox.footnote}</p>
        </div>
      </div>
      <div className={styles.picture} role="img" aria-label={homeBox.alt}>
        <div className={styles.insider}>
          <Insider />
          <span className={styles.quote}>{homeBox.quote}</span>
        </div>
        <Arrow />
        <div className={styles.plan}>
          <div className={styles.planTitle}>
            <b>{homeBox.planTitle}</b>
            <span className={styles.example}>{words.example}</span>
          </div>
          <div className={clsx(styles.step, styles.kept)}>
            <Dot fill="#70deb7" d="m7.5 12.3 3 3 6-6.5" />
            <span>{homeBox.kept}</span>
          </div>
          <div className={clsx(styles.step, styles.skipped)}>
            <Dot fill="#ff7792" d="m8 8 8 8M16 8l-8 8" />
            <s>{homeBox.skipped}</s>
            <span className={styles.stepNote}>{homeBox.skippedNote}</span>
          </div>
          <div className={clsx(styles.step, styles.added)}>
            <Dot fill="#08ec63" d="M12 7.5v9M7.5 12h9" />
            <span>{homeBox.added}</span>
            <span className={styles.stepNote}>{homeBox.addedNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
