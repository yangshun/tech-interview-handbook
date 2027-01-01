'use client';

import ProsePage from '~/components/layouts/prose-page';
import art from '~/images/grind-75.svg';
import Content from './content.mdx';

export default function Page() {
  return (
    <ProsePage title="About Grind 75" art={art} isNumbered={true}>
      <Content />
    </ProsePage>
  );
}
