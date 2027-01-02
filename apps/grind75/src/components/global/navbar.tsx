'use client';

import { Popover } from '@base-ui/react/popover';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { RiExternalLinkLine, RiMenuLine } from 'react-icons/ri';
import GitHubStars from './github-stars';
import { NAVBAR_LINKS } from './links';
import LogoLink from './logo-link';
import ThemeToggle from './theme-toggle';

function NavbarLinks({ onClick }: Readonly<{ onClick?: () => void }>) {
  const pathname = usePathname();

  return NAVBAR_LINKS.map(({ href, label, isExternal }) => {
    const isActive = pathname === href;
    const Anchor = isExternal ? 'a' : Link;

    return (
      <Anchor
        key={href}
        className={clsx(
          'flex items-center gap-1.5 rounded-[0.625rem] px-3 py-2 text-sm font-[620] whitespace-nowrap',
          isActive ? 'bg-tint' : 'hover:bg-ink/5',
        )}
        aria-current={isActive ? 'page' : undefined}
        href={href}
        target={isExternal ? '_blank' : undefined}
        onClick={onClick}>
        {label}
        {isExternal && <RiExternalLinkLine aria-hidden="true" />}
      </Anchor>
    );
  });
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="flex h-17 items-center gap-4 border-b bg-page px-4">
      <LogoLink />
      <nav className="hidden items-center lg:flex xl:ml-4 xl:gap-1">
        <NavbarLinks />
      </nav>
      <div className="ml-auto flex items-center gap-1">
        <GitHubStars />
        <ThemeToggle />
        <Popover.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <Popover.Trigger
            className="grid size-9 place-items-center rounded-[0.625rem] text-xl hover:bg-ink/5 lg:hidden"
            aria-label="Open menu">
            <RiMenuLine aria-hidden="true" />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner
              align="end"
              className="z-20 outline-none"
              side="bottom"
              sideOffset={8}>
              <Popover.Popup className="rounded-2xl border-2 border-outline bg-page p-2 text-ink shadow-[3px_3px_0_var(--outline)]">
                <nav>
                  <NavbarLinks onClick={() => setMobileMenuOpen(false)} />
                </nav>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </header>
  );
}
