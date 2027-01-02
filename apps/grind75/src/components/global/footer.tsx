import Link from 'next/link';
import { RiExternalLinkLine } from 'react-icons/ri';
import { FOOTER_LINKS } from './links';
import LogoLink from './logo-link';

export default function Footer() {
  return (
    <footer className="border-t bg-footer px-4 pt-12 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1.25fr_1fr]">
          <div className="space-y-4 sm:col-span-3 lg:col-span-1">
            <LogoLink />
            <div className="max-w-sm text-[0.9375rem] leading-relaxed">
              <h2 className="font-bold">Have feedback or questions?</h2>
              <p className="text-muted">
                Feel free to email us at{' '}
                <a
                  className="text-link break-words"
                  href="mailto:contact@techinterviewhandbook.org">
                  contact@techinterviewhandbook.org
                </a>
                . We will get back to you as soon as possible.
              </p>
            </div>
          </div>
          {FOOTER_LINKS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-lg font-bold tracking-[-0.03em]">{title}</h2>
              <ul className="mt-3 space-y-2.5 text-[0.9375rem] font-[620]">
                {links.map(({ label, href, isExternal }) => {
                  const Anchor = isExternal ? 'a' : Link;

                  return (
                    <li key={href}>
                      <Anchor
                        className="decoration-primary decoration-[0.16em] underline-offset-[0.22em] hover:underline"
                        href={href}
                        target={isExternal ? '_blank' : undefined}>
                        {label}
                        {isExternal && (
                          <RiExternalLinkLine
                            className="ml-1 inline align-[-0.125em]"
                            aria-hidden="true"
                          />
                        )}
                      </Anchor>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-12 border-t pt-6 text-sm text-muted">
          Copyright &copy; {new Date().getFullYear()} Tech Interview Handbook.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
