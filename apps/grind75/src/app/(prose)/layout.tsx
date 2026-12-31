import type { ReactNode } from 'react';
import ProsePage from '~/components/layouts/prose-page';

export default function Layout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <ProsePage>{children}</ProsePage>;
}
