'use client';

import type { ReactNode } from 'react';

import { MDXProvider } from '@mdx-js/react';

import MDXCustomComponents from '../mdx/mdx-custom-components';

type Props = Readonly<{
  children: ReactNode;
}>;

export default function ProsePage({ children }: Props) {
  return (
    <MDXProvider components={MDXCustomComponents}>
      <div className="bg-white py-6 md:py-12 px-6 md:px-0">
        <div className="text-base prose prose-code:after:content-none prose-code:before:content-none mx-auto lg:max-w-xxl">
          {children}
        </div>
      </div>
    </MDXProvider>
  );
}
