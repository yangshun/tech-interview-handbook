import React from 'react';
import clsx from 'clsx';
import { guideBoxes, words } from './boxes';
import { Partner, WaitlistButton } from './parts';
import styles from './guide.module.css';

const drawings = {
  check: { d: 'm3 8.6 3.2 3.2L13 4.8', strokeWidth: 2.4 },
  flag: { d: 'M4.5 14V2.5h7.5L10 5.5l2 3H4.5', strokeWidth: 2 },
};

function Icon({ icon }) {
  if (!drawings[icon]) {
    return icon;
  }
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true">
      <path
        {...drawings[icon]}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Example() {
  return <span className={styles.example}>{words.example}</span>;
}

function CodePicture({ code, passes, note, label, why }) {
  return (
    <>
      <div className={styles.codeLine}>
        <span className={styles.source}>{code}</span>
        {passes ? (
          <span className={styles.passes}>
            <Icon icon="check" />
            {passes}
          </span>
        ) : (
          <span>{note}</span>
        )}
      </div>
      <div className={styles.verdict}>
        <b>{label}</b> {why}
        <Example />
      </div>
    </>
  );
}

function RowsPicture({ rows }) {
  return rows.map(({ icon, title, tag, note, color }, index) => (
    <div key={title} className={clsx(styles.row, styles[color])}>
      <span className={styles.badge}>
        <Icon icon={icon} />
      </span>
      <span className={styles.note}>
        <b>
          {title}
          {tag && (
            <>
              {' '}
              <span className={styles.tag}>{tag}</span>
            </>
          )}
        </b>
        {note}
      </span>
      {index === rows.length - 1 && <Example />}
    </div>
  ));
}

function DaysPicture({ steps }) {
  return steps.map(({ icon, title, note, color }, index) => (
    <div key={title} className={clsx(styles.step, styles[color])}>
      <span className={styles.badge}>
        <Icon icon={icon} />
      </span>
      <b>{title}</b>
      <span className={styles.note}>{note}</span>
      {index === steps.length - 1 && <Example />}
    </div>
  ));
}

function HintPicture({ hintTitle, hint, answerTitle, answer }) {
  return (
    <>
      <div className={styles.hintText}>
        <b>{hintTitle}</b>
        {hint}
        <Example />
      </div>
      <div className={styles.answer}>
        <b>{answerTitle}</b>
        {answer}
      </div>
    </>
  );
}

const pictures = {
  code: CodePicture,
  rows: RowsPicture,
  days: DaysPicture,
  hint: HintPicture,
};

export default function GuideBox({ name, link }) {
  const box = guideBoxes[name];
  const Picture = pictures[box.picture];
  return (
    <div className={styles.inner}>
      <Partner styles={styles} />
      <p className={styles.headline}>{box.headline}</p>
      <div
        className={clsx(
          styles.picture,
          styles[box.picture],
          box.isPattern && styles.pattern,
        )}
        role="img"
        aria-label={box.alt}>
        <Picture {...box} />
      </div>
      <div className={styles.action}>
        <p className={styles.copy}>{box.copy}</p>
        <WaitlistButton styles={styles} link={link} />
      </div>
    </div>
  );
}
