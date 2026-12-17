import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { RiArrowRightLine, RiCheckboxCircleFill } from 'react-icons/ri';
import { algorithmTopics } from '@site/src/data/algorithmTopics';
import { illustration } from './chapter';
import { readId, useProgress } from './progress';

function Topic({ topic, read }) {
  const { name, priority, hours, id } = topic;
  return (
    <Link className="book-topic" to={'/' + id + '/'}>
      <img
        width={48}
        height={45}
        loading="lazy"
        alt=""
        src={useBaseUrl(illustration(id))}
      />
      <span>
        {name}
        <small>
          {priority} priority · {hours} {hours === 1 ? 'hour' : 'hours'}
        </small>
      </span>
      {read ? (
        <RiCheckboxCircleFill className="book-read" title="Read" />
      ) : (
        <RiArrowRightLine aria-hidden="true" />
      )}
    </Link>
  );
}

export default function TopicDirectory() {
  const { completed } = useProgress();
  const count = algorithmTopics.filter(({ id }) =>
    completed.has(readId(id)),
  ).length;
  return (
    <section className="book-directory" aria-label="Algorithm study guides">
      <strong>
        {count} of {algorithmTopics.length} guides read
      </strong>
      <progress
        aria-label="Algorithm guides read"
        value={count}
        max={algorithmTopics.length}
      />
      <div className="book-topics">
        {algorithmTopics.map((topic) => (
          <Topic
            key={topic.id}
            topic={topic}
            read={completed.has(readId(topic.id))}
          />
        ))}
      </div>
    </section>
  );
}
