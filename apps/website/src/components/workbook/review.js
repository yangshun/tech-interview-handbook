import React from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  RiCheckboxCircleFill,
  RiCheckLine,
  RiLightbulbLine,
  RiArrowDownSLine,
} from 'react-icons/ri';
import { useProgress, readId, toggle } from './progress';

export function ReadButton() {
  const { metadata } = useDoc();
  const id = readId(metadata.id);
  const read = useProgress().completed.has(id);
  return (
    <button
      type="button"
      className="book-toggle"
      aria-pressed={read}
      onClick={() => toggle(id)}>
      {read ? (
        <RiCheckboxCircleFill aria-hidden="true" />
      ) : (
        <RiCheckLine aria-hidden="true" />
      )}
      {read ? 'Read' : 'Mark as read'}
    </button>
  );
}

export function Challenge({ guide }) {
  const art = useBaseUrl('img/topics/quiz.svg');
  return (
    <aside className="book-challenge" aria-label="Try it yourself">
      <strong>
        <img alt="" src={art} width={39} height={36} /> Try it yourself
      </strong>
      <p>{guide.prompt}</p>
      <details>
        <summary>
          <RiLightbulbLine aria-hidden="true" />
          Hint <RiArrowDownSLine aria-hidden="true" />
        </summary>
        <p>{guide.hint}</p>
      </details>
      <details>
        <summary>
          Sample answer <RiArrowDownSLine aria-hidden="true" />
        </summary>
        <p>{guide.answer}</p>
      </details>
    </aside>
  );
}

export function WorkbookCheck({ id, label }) {
  const checked = useProgress().completed.has(id);
  return (
    <input
      type="checkbox"
      className="book-check"
      aria-label={label}
      checked={checked}
      onChange={() => toggle(id)}
    />
  );
}

export function Review({ guide }) {
  const art = useBaseUrl('img/topics/resume.svg');
  const { metadata } = useDoc();
  const { temporary } = useProgress();
  return (
    <section className="book-review" aria-label="Review checklist">
      <strong>
        <img alt="" src={art} width={40} height={38} /> Before you move on
      </strong>
      {Object.entries(guide.tasks).map(([key, task]) => (
        <label key={key}>
          <WorkbookCheck id={'task:' + metadata.id + ':' + key} label={task} />
          {task}
        </label>
      ))}
      <div>
        <ReadButton />
        <small role="status">
          {temporary
            ? 'Storage unavailable. Progress lasts only in this tab.'
            : 'Progress is saved in this browser.'}
        </small>
      </div>
    </section>
  );
}
