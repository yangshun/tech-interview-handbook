'use client';

import ProsePage from '~/components/layouts/prose-page';
import art from '~/images/quiz.svg';
import Content from './content.mdx';

export default function Page() {
  return (
    <ProsePage title="Frequently Asked Questions" art={art} isNumbered={true}>
      <Content />
    </ProsePage>
  );
}
