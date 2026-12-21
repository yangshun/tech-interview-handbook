import React from 'react';
import Link from '@docusaurus/Link';
import { useBlogPost } from '@docusaurus/plugin-content-blog/client';
import BlogPostItemContainer from '@theme/BlogPostItem/Container';
import BlogPostItemContent from '@theme/BlogPostItem/Content';
import BlogPostItemFooter from '@theme/BlogPostItem/Footer';
import {
  authorImage,
  PostDate,
  PostLabel,
  usePostCover,
} from '@site/src/components/blog';

function PostAuthor({ author, image }) {
  const { name, title, url } = author;
  const photo = image && (
    <img className="avatar__photo" src={image} alt={name} />
  );
  return (
    <div className="avatar">
      {url && photo ? (
        <Link href={url} className="avatar__photo-link">
          {photo}
        </Link>
      ) : (
        photo
      )}
      <div className="avatar__intro">
        <div className="avatar__name">
          {url ? <Link href={url}>{name}</Link> : name}
        </div>
        {title && <small className="avatar__subtitle">{title}</small>}
      </div>
    </div>
  );
}

export default function BlogPostItem({ children }) {
  const { metadata, assets } = useBlogPost();
  const { title, authors, date, readingTime } = metadata;
  const cover = usePostCover(metadata);
  return (
    <BlogPostItemContainer className={cover.className}>
      <header className="chapter-heading">
        <div>
          <PostLabel topic={cover.topic} readingTime={readingTime} />
          <h1>{title}</h1>
        </div>
        <div className="chapter-art">
          <img alt="" src={cover.src} />
        </div>
      </header>
      <div className="blog-byline">
        {authors.map((author, index) => (
          <PostAuthor
            key={author.name}
            author={author}
            image={assets.authorsImageUrls[index] ?? authorImage(author)}
          />
        ))}
        <PostDate date={date} />
      </div>
      <BlogPostItemContent className="book-prose">
        {children}
      </BlogPostItemContent>
      <BlogPostItemFooter />
    </BlogPostItemContainer>
  );
}
