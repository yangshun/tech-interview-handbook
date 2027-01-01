'use client';

import ProsePage from '~/components/layouts/prose-page';
import art from '~/images/calendar.svg';
import Content from './content.mdx';

export default function Page() {
  return (
    <ProsePage title="Changelog" art={art}>
      <Content />
    </ProsePage>
  );
}
