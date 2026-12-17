import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { RiArrowLeftLine } from 'react-icons/ri';
import '@site/src/css/blog.css';

export default function BlogLayout({ children, toc, index }) {
  return (
    <Layout>
      <main
        className="blog-main"
        itemScope={true}
        itemType="https://schema.org/Blog">
        <div>
          {!index && (
            <Link className="blog-back" to="/blog/">
              <RiArrowLeftLine aria-hidden="true" />
              All posts
            </Link>
          )}
          {children}
        </div>
        {toc && <aside>{toc}</aside>}
      </main>
    </Layout>
  );
}
