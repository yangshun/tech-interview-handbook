import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SearchPage from '@theme-original/SearchPage';

// Keep the site title in link previews, independent of the search query.
export default function HandbookSearchPage(props) {
  const { siteConfig } = useDocusaurusContext();
  return (
    <>
      <SearchPage {...props} />
      <Head>
        <meta property="og:title" content={siteConfig.title} />
      </Head>
    </>
  );
}
