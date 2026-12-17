import React from 'react';
import { useBlogPost } from '@docusaurus/theme-common/internal';
import BlogPostItemContainer from '@theme/BlogPostItem/Container';
import BlogPostItemContent from '@theme/BlogPostItem/Content';
import BlogPostItemFooter from '@theme/BlogPostItem/Footer';
import BlogPostItemHeaderAuthor from '@theme/BlogPostItem/Header/Author';
import {
  authorImage,
  PostLabel,
  usePostCover,
} from '@site/src/components/blog';

export default function BlogPostItem({ children }) {
  const { metadata, assets } = useBlogPost();
  const { title, authors, date, formattedDate, readingTime } = metadata;
  const cover = usePostCover(metadata);
  return (
    <BlogPostItemContainer className={cover.className}>
      <header className="chapter-heading">
        <div>
          <PostLabel topic={cover.topic} readingTime={readingTime} />
          <h1 itemProp="headline">{title}</h1>
        </div>
        <div className="chapter-art">
          <img alt="" src={cover.src} />
        </div>
      </header>
      <div className="blog-byline">
        {authors.map((author, index) => (
          <BlogPostItemHeaderAuthor
            key={author.name}
            author={{
              ...author,
              imageURL: assets.authorsImageUrls[index] ?? authorImage(author),
            }}
          />
        ))}
        <time itemProp="datePublished" dateTime={date}>
          {formattedDate}
        </time>
      </div>
      <BlogPostItemContent className="book-prose">
        {children}
      </BlogPostItemContent>
      <BlogPostItemFooter />
    </BlogPostItemContainer>
  );
}
