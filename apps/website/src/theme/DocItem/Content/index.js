import React from 'react';
import Link from '@docusaurus/Link';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { useDateTimeFormat } from '@docusaurus/theme-common/internal';
import useBaseUrl from '@docusaurus/useBaseUrl';
import MDXContent from '@theme/MDXContent';
import authors from '@site/blog/authors.json';
import { repositoryUrl } from '@site/src/data/links';
import { guides } from '@site/src/data/workbook';
import { ChapterHeading } from '@site/src/components/workbook/chapter';
import {
  Challenge,
  ReadButton,
  Review,
} from '@site/src/components/workbook/review';
import styles from './styles.module.css';

function ChapterDetails() {
  const { metadata } = useDoc();
  const { lastUpdatedAt, lastUpdatedBy } = metadata;
  const updatedAt = lastUpdatedAt && new Date(lastUpdatedAt);
  const dateFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <div className={styles.details}>
      <span className={styles.byline}>
        <Link className="book-link" href={authors.yangshun.socials.linkedin}>
          <img
            src={useBaseUrl('img/authors/yangshun.webp')}
            width={26}
            height={26}
            alt=""
          />
          {authors.yangshun.name}
        </Link>{' '}
        and{' '}
        <Link
          className="book-link"
          href={`${repositoryUrl}/graphs/contributors`}>
          contributors
        </Link>
      </span>
      {updatedAt && (
        <time
          dateTime={updatedAt.toISOString()}
          title={lastUpdatedBy && `Last updated by ${lastUpdatedBy}`}>
          Updated {dateFormat.format(updatedAt)}
        </time>
      )}
      <ReadButton />
    </div>
  );
}

export default function DocItemContent({ children, mobileToc }) {
  const { metadata, frontMatter, contentTitle } = useDoc();
  const guide = guides[metadata.id];
  return (
    <>
      {!frontMatter.hide_title && contentTitle === undefined && (
        <ChapterHeading />
      )}
      <ChapterDetails />
      {mobileToc}
      <div className="theme-doc-markdown book-prose markdown">
        {guide && <Challenge key={metadata.id} guide={guide} />}
        <MDXContent>{children}</MDXContent>
      </div>
      {guide && <Review guide={guide} />}
    </>
  );
}
