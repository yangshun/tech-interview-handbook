'use client';

import { MDXProvider } from '@mdx-js/react';
import clsx from 'clsx';
import type { StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import MDXCustomComponents from '../mdx/mdx-custom-components';
import PageHero from './page-hero';

type Props = Readonly<{
  title: string;
  art: StaticImageData;
  isNumbered?: boolean;
  children: ReactNode;
}>;

export default function ProsePage({
  title,
  art,
  isNumbered = false,
  children,
}: Props) {
  return (
    <main className="mx-auto max-w-[52rem] px-4 pt-6 pb-16 sm:px-6 md:pt-10">
      <PageHero label="Grind 75" title={title} art={art} />
      <div className={clsx('prose mt-10', isNumbered && 'prose-numbered')}>
        <MDXProvider components={MDXCustomComponents}>{children}</MDXProvider>
      </div>
    </main>
  );
}
