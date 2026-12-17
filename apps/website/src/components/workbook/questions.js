import React from 'react';
import Link from '@docusaurus/Link';
import { RiArrowRightUpLine, RiLockLine } from 'react-icons/ri';
import practice from '@site/src/data/practice.json';
import { WorkbookCheck } from './review';

export function PracticeProblem({
  slug,
  title,
  url,
  difficulty,
  paid,
  duration,
}) {
  const alternative = practice.alternatives[slug];
  const design = slug.startsWith('system-design/');
  return (
    <>
      <WorkbookCheck
        id={'problem:' + slug}
        label={'Completed ' + (design ? title : slug.replaceAll('-', ' '))}
      />
      <span className="book-practice">
        <span>
          <Link href={url}>{title}</Link>
          {paid && (
            <span className="book-paid">
              <RiLockLine aria-hidden="true" />
              Paid
            </span>
          )}
          {alternative && (
            <small className="book-alternative">
              <Link
                href={
                  'https://www.greatfrontend.com/questions/algo/' +
                  alternative +
                  '?fpr=yangshun&utm_source=techinterviewhandbook&utm_medium=referral&utm_content=algorithms'
                }
                aria-label={'Practice ' + title + ' on GreatFrontEnd'}>
                GreatFrontEnd <RiArrowRightUpLine aria-hidden="true" />
              </Link>
            </small>
          )}
        </span>
        <span className="book-problem-meta">
          {duration && <small>{duration} min</small>}
          {difficulty && (
            <span className={'book-level ' + difficulty.toLowerCase()}>
              {difficulty}
            </span>
          )}
        </span>
      </span>
    </>
  );
}
