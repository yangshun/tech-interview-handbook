import React from 'react';
import { useDateTimeFormat } from '@docusaurus/theme-common/internal';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { RiTimeLine } from 'react-icons/ri';

const covers = {
  'how-to-have-successful-software-engineering-internship': {
    topic: 'Internships',
    chapter: 'intro',
    art: 'introduction',
  },
  'getting-a-tech-job-as-an-undergraduate': {
    topic: 'Job search',
    chapter: 'offers',
    art: 'offers',
  },
  'why-you-should-include-debugging-in-the-interview-process': {
    topic: 'Interviews',
    chapter: 'coding',
    art: 'build-front-end-user-interfaces',
  },
  'take-control-over-your-coding-interview': {
    topic: 'Coding',
    chapter: 'algorithms',
    art: 'algorithms',
  },
  'front-end-vs-back-end-system-design-interviews': {
    topic: 'System design',
    chapter: 'design',
    art: 'front-end-system-design',
  },
  'my-experience-working-as-a-meta-facebook-engineer': {
    topic: 'Career',
    chapter: 'career',
    art: 'company-interview-questions',
  },
  'a-glimpse-into-front-end-interviews': {
    topic: 'Interviews',
    chapter: 'intro',
    art: 'trivia',
  },
  'resume-improvement-case-study': {
    topic: 'Résumés',
    chapter: 'resume',
    art: 'resume',
  },
  'front-end-career-questions': {
    topic: 'Career',
    chapter: 'behavioral',
    art: 'behavioral',
  },
  'facebook-career-questions-and-answers': {
    topic: 'Career',
    chapter: 'offers',
    art: 'company-interview-questions',
  },
  'importance-of-communicating-effectively-as-engineers': {
    topic: 'Communication',
    chapter: 'behavioral',
    art: 'behavioral',
  },
  'summing-root-to-leaf-numbers': {
    topic: 'Algorithms',
    chapter: 'algorithms',
    art: 'algorithms',
  },
  'are-front-end-development-skills-enough-for-a-career': {
    topic: 'Career',
    chapter: 'coding',
    art: 'build-front-end-user-interfaces',
  },
};

export function authorImage(author) {
  return author?.imageURL === 'https://github.com/yangshun.png'
    ? '/img/authors/yangshun.webp'
    : author?.imageURL;
}

export function usePostCover({ frontMatter }) {
  const { topic, chapter, art } = covers[frontMatter.slug] ?? {
    topic: 'Engineering',
    chapter: 'intro',
    art: 'introduction',
  };
  return {
    topic,
    className: `chapter-${chapter}`,
    src: useBaseUrl(`img/chapters/${art}.svg`),
  };
}

export function PostDate({ date, itemProp }) {
  const dateFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <time itemProp={itemProp} dateTime={date}>
      {dateFormat.format(new Date(date))}
    </time>
  );
}

export function PostLabel({ topic, readingTime }) {
  return (
    <div className="blog-label">
      <span>{topic}</span>
      {readingTime != null && (
        <span className="book-duration">
          <RiTimeLine aria-hidden="true" />
          {Math.ceil(readingTime)} min read
        </span>
      )}
    </div>
  );
}
