import Link from 'next/link';
import type { ComponentProps } from 'react';

function Anchor({ href = '#', ...props }: ComponentProps<'a'>) {
  return href.startsWith('http') ? (
    <a
      className="text-link"
      target="_blank"
      rel="noreferrer noopener"
      href={href}
      {...props}
    />
  ) : (
    <Link className="text-link" href={href} {...props} />
  );
}

const components = { a: Anchor };

export default components;
