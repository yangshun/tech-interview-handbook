import React from 'react';
import { words } from './boxes';

export function Partner({ styles }) {
  return (
    <div className={styles.partner}>
      <span className={styles.mark}>
        <svg viewBox="0 0 160 160" fill="currentColor" aria-hidden="true">
          <g transform="translate(80 80) scale(.9) translate(-85.5 -78)">
            <path d="M52 4L77 23L50 107Q48 114 56 114H92L84 138H44Q16 138 25 110Z" />
            <path d="M119 152L94 133L121 49Q123 42 115 42H79L87 18H127Q155 18 146 46Z" />
          </g>
        </svg>
      </span>
      <span>
        <b>{words.partner}</b>
        {words.partnerIs}
      </span>
    </div>
  );
}

export function WaitlistButton({ styles, link }) {
  return (
    <a className={styles.button} target="_blank" {...link}>
      {words.button}
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 8.4 7.4 17 6 15.6 14.6 7H7V5h11v11h-2V8.4Z" />
      </svg>
    </a>
  );
}
