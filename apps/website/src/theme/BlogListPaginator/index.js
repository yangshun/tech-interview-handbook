import React from 'react';
import Link from '@docusaurus/Link';
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri';

export default function BlogListPaginator({ metadata }) {
  const { previousPage, nextPage, page, totalPages } = metadata;
  if (!previousPage && !nextPage) {
    return null;
  }

  return (
    <nav className="blog-pager" aria-label="Blog pages">
      {previousPage && (
        <Link to={previousPage} rel="prev">
          <RiArrowLeftLine aria-hidden="true" />
          Newer posts
        </Link>
      )}
      <span aria-current="page">
        Page {page} of {totalPages}
      </span>
      {nextPage && (
        <Link to={nextPage} rel="next">
          Older posts
          <RiArrowRightLine aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
