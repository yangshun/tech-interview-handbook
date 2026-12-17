import React from 'react';
import { HtmlClassNameProvider, PageMetadata } from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogPostItems from '@theme/BlogPostItems';

export default function BlogArchivePage({ archive }) {
  const years = new Map();
  for (const post of archive.blogPosts) {
    const year = post.metadata.date.slice(0, 4);
    if (!years.has(year)) {
      years.set(year, []);
    }
    years.get(year).push({ content: post });
  }

  return (
    <HtmlClassNameProvider className="blog-wrapper blog-archive">
      <PageMetadata
        title="Archive"
        description="Browse all Tech Interview Handbook blog posts by year."
      />
      <BlogLayout>
        <h1>Archive</h1>
        {Array.from(years, ([year, items]) => (
          <section key={year} className="blog-year">
            <h2 id={year}>{year}</h2>
            <BlogPostItems items={items} heading="h3" />
          </section>
        ))}
      </BlogLayout>
    </HtmlClassNameProvider>
  );
}
