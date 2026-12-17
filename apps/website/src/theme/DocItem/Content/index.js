import React from 'react';
import Link from '@docusaurus/Link';
import { useDoc } from '@docusaurus/theme-common/internal';
import useBaseUrl from '@docusaurus/useBaseUrl';
import MDXContent from '@theme/MDXContent';
import { authorUrl, repositoryUrl } from '@site/src/data/links';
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
  const { lastUpdatedAt, lastUpdatedBy, formattedLastUpdatedAt } = metadata;
  return (
    <div className={styles.details}>
      <span className={styles.byline}>
        <Link className="book-link" href={authorUrl}>
          <img
            src={useBaseUrl('img/authors/yangshun.webp')}
            width={26}
            height={26}
            alt=""
          />
          Yangshun Tay
        </Link>{' '}
        and{' '}
        <Link
          className="book-link"
          href={`${repositoryUrl}/graphs/contributors`}>
          contributors
        </Link>
      </span>
      {lastUpdatedAt && formattedLastUpdatedAt && (
        <time
          dateTime={new Date(lastUpdatedAt * 1000).toISOString()}
          title={lastUpdatedBy && `Last updated by ${lastUpdatedBy}`}>
          Updated {formattedLastUpdatedAt}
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
