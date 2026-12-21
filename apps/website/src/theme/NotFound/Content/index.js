import React from 'react';
import { PageMetadata } from '@docusaurus/theme-common';
import { DEFAULT_SEARCH_TAG } from '@docusaurus/theme-common/internal';
import NotFoundContent from '@theme-original/NotFound/Content';
import SearchMetadata from '@theme/SearchMetadata';

// The docs router otherwise gives missing pages the docs search tag and site title.
export default function HandbookNotFoundContent(props) {
  return (
    <>
      <PageMetadata title="Page Not Found" />
      <SearchMetadata tag={DEFAULT_SEARCH_TAG} />
      <NotFoundContent {...props} />
    </>
  );
}
