'use client';

import { Popover } from '@base-ui/react/popover';
import { Bars3Icon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useState } from 'react';
import LogoLink from './logo-link';

const LINKS: ReadonlyArray<
  Readonly<{
    id: string;
    label: string;
    href: string;
    target?: string;
  }>
> = [
  {
    id: 'tih',
    label: 'Tech Interview Handbook',
    href: 'https://www.techinterviewhandbook.org',
    target: '_blank',
  },
  {
    id: 'algo-cheatsheet',
    label: 'Algorithms Cheatsheet',
    href: 'https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/',
    target: '_blank',
  },
  {
    id: 'changelog',
    label: 'Changelog',
    href: '/changelog',
  },
  {
    id: 'faq',
    label: 'FAQ',
    href: '/faq',
  },
  {
    id: 'about',
    label: 'About',
    href: '/about',
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative border-b border-gray-200 bg-white">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2 lg:justify-start lg:space-x-10">
          <div className="flex justify-start lg:w-0 lg:flex-1">
            <div>
              <LogoLink />
            </div>
          </div>
          <div className="-mr-2 -my-2 lg:hidden">
            <Popover.Root
              open={mobileMenuOpen}
              onOpenChange={setMobileMenuOpen}>
              <Popover.Trigger className="bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-hidden focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                <span className="sr-only">Open menu</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Positioner
                  align="end"
                  className="z-20 outline-none"
                  side="bottom"
                  sideOffset={8}>
                  <Popover.Popup className="bg-white rounded-lg shadow-md ring-1 ring-black/5 p-2">
                    <div className="py-2 px-4 space-y-6">
                      <div>
                        {LINKS.map(({ id, href, label, target }) => (
                          <Link
                            href={href}
                            key={id}
                            className="whitespace-nowrap -full flex items-center py-2 border border-transparent rounded-md text-sm font-medium text-gray-500 hover:text-gray-900"
                            onClick={() => setMobileMenuOpen(false)}
                            target={target}>
                            {label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </div>
          <div className="hidden lg:flex items-center justify-end lg:flex-1 lg:w-0 space-x-6">
            <iframe
              src="https://ghbtns.com/github-btn.html?user=yangshun&amp;repo=tech-interview-handbook&amp;type=star&amp;count=true&amp;size=large"
              width={180}
              height={30}
              title="GitHub Stars"
            />
            {LINKS.map(({ id, href, label, target }) => (
              <Link
                className="whitespace-nowrap text-xs font-medium text-gray-500 hover:text-gray-900"
                target={target}
                href={href}
                key={id}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
