import Link from 'next/link';
import type { ComponentProps } from 'react';

function Anchor({ href, ...props }: ComponentProps<'a'>) {
  // Treat as external link.
  const isExternalURL = href != null && href.startsWith('http');

  return (
    <Link
      className="text-indigo-500 hover:text-indigo-600"
      {...(isExternalURL
        ? { target: '_blank', rel: 'noreferrer noopener' }
        : {})}
      href={href ?? '#'}
      {...props}
    />
  );
}

const components = { a: Anchor };

export default components;
