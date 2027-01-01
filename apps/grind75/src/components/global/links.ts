export type SiteLink = Readonly<{
  label: string;
  href: string;
  isExternal?: boolean;
}>;

const HANDBOOK_URL = 'https://www.techinterviewhandbook.org';
export const GITHUB_URL = 'https://github.com/yangshun/tech-interview-handbook';

export const PAGE_LINKS: ReadonlyArray<SiteLink> = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Changelog', href: '/changelog' },
  { label: 'About', href: '/about' },
];

export const NAVBAR_LINKS: ReadonlyArray<SiteLink> = [
  ...PAGE_LINKS,
  {
    label: 'Algorithms Cheatsheet',
    href: `${HANDBOOK_URL}/algorithms/study-cheatsheet/`,
    isExternal: true,
  },
  { label: 'Tech Interview Handbook', href: HANDBOOK_URL, isExternal: true },
];

export const FOOTER_LINKS: ReadonlyArray<
  Readonly<{ title: string; links: ReadonlyArray<SiteLink> }>
> = [
  {
    title: 'Grind 75',
    links: [{ label: 'Questions', href: '/' }, ...PAGE_LINKS],
  },
  {
    title: 'Tech Interview Handbook',
    links: [
      {
        label: 'Start reading',
        href: `${HANDBOOK_URL}/software-engineering-interview-guide/`,
        isExternal: true,
      },
      {
        label: 'Algorithms cheatsheets',
        href: `${HANDBOOK_URL}/algorithms/study-cheatsheet/`,
        isExternal: true,
      },
      {
        label: 'Coding interview study plan',
        href: `${HANDBOOK_URL}/coding-interview-study-plan/`,
        isExternal: true,
      },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'GitHub', href: GITHUB_URL, isExternal: true },
      {
        label: 'Discord',
        href: 'https://discord.com/invite/usMqNaPczq',
        isExternal: true,
      },
      {
        label: 'Telegram',
        href: 'https://t.me/techinterviewhandbook',
        isExternal: true,
      },
      {
        label: 'Twitter',
        href: 'https://twitter.com/techinterviewhb',
        isExternal: true,
      },
    ],
  },
];
