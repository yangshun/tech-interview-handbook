'use client';

import Contact from '../home/contact';

import type { ReactNode } from 'react';

export default function MainLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <main className="space-y-12 sm:space-y-24 md:space-y-36 bg-white pb-12 md:pb-24">
      {children}
      <Contact />
    </main>
  );
}
