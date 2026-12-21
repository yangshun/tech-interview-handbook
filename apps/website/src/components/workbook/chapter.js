import React from 'react';
import {
  useDoc,
  useDocsSidebar,
  isActiveSidebarItem,
} from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { RiTimeLine } from 'react-icons/ri';
import Heading from '@theme/Heading';
import GitHubButton from '../github-stars';
import { algorithmTopics } from '@site/src/data/algorithmTopics';

export function sidebarLinks(items) {
  return items.flatMap((item) =>
    item.items ? sidebarLinks(item.items) : item.docId ? [item] : [],
  );
}

const titles = {
  'software-engineering-interview-guide': 'Software engineering interviews',
  resume: 'Writing your résumé',
  'coding-interview-prep': 'Preparing for coding interviews',
  'programming-languages-for-coding-interviews': 'Choosing a coding language',
  'coding-interview-study-plan': 'Coding interview study plan',
  'coding-interview-cheatsheet': 'Coding interview cheatsheet',
  'coding-interview-techniques': 'Problem-solving techniques',
  'coding-interview-rubrics': 'Coding interview rubrics',
  'mock-interviews': 'Mock coding interviews',
  'system-design': 'System design interviews',
  'behavioral-interview': 'Preparing for behavioral interviews',
  'behavioral-interview-rubrics': 'Behavioral interview rubrics',
  'behavioral-interview-questions': 'Behavioral interview questions',
  'self-introduction': 'Introducing yourself',
  'final-questions': 'Questions to ask your interviewer',
  'algorithms/study-cheatsheet': 'Algorithm study guides',
  'career-growth': 'Career growth',
  'engineering-levels': 'Engineering levels',
  'interviewer-cheatsheet': 'Interviewer cheatsheet',
  landscape: 'The engineering landscape',
};

const covers = {
  'software-engineering-interview-guide': 'introduction',
  resume: 'resume',
  'resume-overview': 'resume',
  'coding-interview-study-plan': 'introduction',
  'coding-interview-cheatsheet': 'resume',
  'coding-interview-rubrics': 'trivia',
  'coding-interview-techniques': 'algorithms',
  'mock-interviews': 'behavioral',
  'system-design': 'front-end-system-design',
  'behavioral-interview': 'behavioral',
  'behavioral-interview-rubrics': 'resume',
  'behavioral-interview-senior-candidates': 'behavioral',
  'behavioral-interview-questions': 'trivia',
  'self-introduction': 'behavioral',
  'final-questions': 'trivia',
  'understanding-compensation': 'offers',
  negotiation: 'offers',
  'negotiation-rules': 'offers',
  'choosing-between-companies': 'company-interview-questions',
  'algorithms/study-cheatsheet': 'algorithms',
  'algorithms/oop': 'front-end-system-design',
  'career-growth': 'algorithms',
  'engineering-levels': 'algorithms',
  landscape: 'company-interview-questions',
  'interview-formats-top-companies': 'company-interview-questions',
  'interviewer-cheatsheet': 'resume',
  'best-coding-interview-courses': 'introduction',
  'best-practice-questions': 'trivia',
};

export function illustration(id) {
  if (algorithmTopics.some((topic) => topic.id === id)) {
    return 'img/' + id + '.svg';
  }
  return (
    'img/chapters/' + (covers[id] ?? 'build-front-end-user-interfaces') + '.svg'
  );
}

export function useChapter() {
  const { metadata } = useDoc();
  const sidebar = useDocsSidebar();
  const chapters = sidebar?.items ?? [];
  const index = chapters.findIndex((item) =>
    isActiveSidebarItem(item, metadata.permalink),
  );
  const chapter = chapters[index];
  if (!chapter) {
    return metadata.id === 'resume-overview'
      ? { className: 'chapter-resume', label: 'Getting an interview' }
      : { className: 'chapter-algorithms', label: 'Algorithms' };
  }
  return {
    className: chapter.className,
    label: chapter.label,
    number: String(index + 1).padStart(2, '0'),
  };
}

export function ChapterHeading() {
  const { metadata } = useDoc();
  const { siteConfig } = useDocusaurusContext();
  const { number, label } = useChapter();
  const art = useBaseUrl(illustration(metadata.id));
  const topic = algorithmTopics.find((item) => item.id === metadata.id);
  const title = topic?.name ?? titles[metadata.id] ?? metadata.title;
  const minutes = siteConfig.customFields.readingMinutes[metadata.source];
  return (
    <header className="chapter-heading">
      <div>
        <div className="chapter-label">
          {number && <span>Chapter {number}</span>}
          {label}
        </div>
        <Heading as="h1">{title}</Heading>
        <div className="chapter-meta">
          {minutes && (
            <span className="book-duration">
              <RiTimeLine aria-hidden="true" />
              {minutes} min read
            </span>
          )}
          <GitHubButton />
        </div>
      </div>
      <div className="chapter-art">
        <img src={art} alt="" width={160} height={150} />
      </div>
    </header>
  );
}
