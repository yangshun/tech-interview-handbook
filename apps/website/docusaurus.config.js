const fs = require('node:fs');
const path = require('node:path');
const {
  default: ssrTemplate,
} = require('@docusaurus/core/lib/ssg/ssgTemplate.html');
const { themes } = require('prism-react-renderer');
const { PARTNER_BOXES_ARE_LIVE } = require('./src/components/PartnerBox/boxes');

// Before anything shows, pick the one visit in five that keeps the page without
// our interview prep partner's boxes.
function partnerHoldback() {
  return {
    name: 'partner-holdback',
    injectHtmlTags: () => ({
      headTags: [
        {
          tagName: 'script',
          innerHTML:
            "if(Math.random()<0.2)document.documentElement.dataset.partner='off'",
        },
      ],
    }),
  };
}

// Compute reading times at build time. Study estimates include practice as well.
function estimateMinutes(text) {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}

function readingMinutes() {
  const root = path.join(__dirname, 'contents');
  const result = {};
  for (const file of fs.readdirSync(root, { recursive: true })) {
    if (
      !file.endsWith('.md') ||
      file.split(path.sep).some((part) => part.startsWith('_'))
    ) {
      continue;
    }
    const markdown = fs.readFileSync(path.join(root, file), 'utf8');
    const body = markdown
      .replace(/^---[\s\S]*?\n---/, '')
      // Keep the partner's box from changing a guide's reading time.
      .replace(/<PartnerBox[^>]*>/g, '')
      .replace(/<[^>]*>|\]\([^)]*\)/g, ' ');
    result['@site/contents/' + file.split(path.sep).join('/')] =
      estimateMinutes(body);
  }
  return result;
}

module.exports = {
  customFields: { readingMinutes: readingMinutes() },
  title: 'Tech Interview Handbook',
  tagline: 'Free curated interview preparation materials for busy people',
  url: 'https://www.techinterviewhandbook.org',
  baseUrl: '/',
  trailingSlash: true,
  favicon: 'img/favicon.svg',
  organizationName: 'yangshun',
  projectName: 'tech-interview-handbook',
  // React 18's streaming renderer can pad UTF-8 chunk boundaries with NULs.
  ssrTemplate: ssrTemplate.replace(
    'it.appHtml',
    'it.appHtml.replaceAll("\\0", "")',
  ),
  themeConfig: {
    image: 'social/handbook.png',
    announcementBar: {
      id: 'gfe-2', // Increment on change,
      backgroundColor: '#5851bd',
      textColor: '#ffffff',
      content: `<span class="handbook-announcement-detail">We built a front end interview prep platform with engineers from Google and Amazon.</span>
        <a href="https://www.greatfrontend.com?fpr=yangshun&utm_source=techinterviewhandbook&utm_medium=referral&utm_content=banner" target="_blank" rel="noopener">Check out GreatFrontEnd today</a>!`,
      isCloseable: false,
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula,
    },
    navbar: {
      title: 'Tech Interview Handbook',
      logo: {
        alt: 'Tech Interview Handbook Logo',
        src: 'img/logo.svg',
        width: 200,
        height: 160,
      },
      hideOnScroll: false,
      items: [
        {
          label: 'Start reading',
          href: '/software-engineering-interview-guide/',
          position: 'left',
        },
        {
          label: 'Coding',
          href: '/coding-interview-prep/',
        },
        {
          label: 'Algorithms',
          to: '/algorithms/study-cheatsheet/',
        },
        { label: 'Blog', to: '/blog/', position: 'left' },
        {
          label: 'Grind 75',
          href: 'https://www.techinterviewhandbook.org/grind75/',
          position: 'left',
        },
        {
          label: 'Front End',
          href: 'https://www.frontendinterviewhandbook.com',
          position: 'left',
        },
        {
          type: 'custom-github-stars',
          position: 'right',
        },
        {
          href: 'https://linkedin.com/in/yangshun',
          position: 'right',
          className: 'navbar-icon',
          'aria-label': 'LinkedIn',
          html: `<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 16 16" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"></path></svg>`,
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} Tech Interview Handbook. Built with Docusaurus.`,
      links: [
        {
          title: 'General',
          items: [
            {
              label: 'Start reading',
              href: '/software-engineering-interview-guide/',
            },
            {
              label: 'Prepare a FAANG-ready resume',
              href: '/resume/',
            },
            {
              label: 'Algorithms cheatsheets',
              to: '/algorithms/study-cheatsheet/',
            },
            {
              label: 'Blog',
              to: '/blog/',
            },
          ],
        },
        {
          title: 'Interviews',
          items: [
            {
              label: 'Coding interviews',
              href: '/coding-interview-prep/',
            },
            {
              label: 'Coding interview study plan',
              href: '/coding-interview-study-plan/',
            },
            {
              label: 'System design interviews',
              href: '/system-design/',
            },
            {
              label: 'Behavioral interviews',
              href: '/behavioral-interview/',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/yangshun/tech-interview-handbook',
            },
            {
              label: 'Discord',
              href: 'https://discord.com/invite/usMqNaPczq',
            },
            {
              label: 'Telegram',
              href: 'https://t.me/techinterviewhandbook',
            },
            {
              label: 'Twitter',
              href: 'https://twitter.com/techinterviewhb',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Grind 75',
              href: 'https://www.techinterviewhandbook.org/grind75/',
            },
            {
              label: 'Front End Interview Handbook',
              href: 'https://www.frontendinterviewhandbook.com',
            },
            {
              label: 'Contact us',
              href: 'mailto:contact@techinterviewhandbook.org',
            },
            {
              label: 'Facebook',
              href: 'https://www.facebook.com/techinterviewhandbook',
            },
          ],
        },
      ],
    },
    algolia: {
      appId: 'Y09P1J4IPV',
      apiKey: 'e12588cbae68d752469921cc46e9cb66',
      indexName: 'techinterviewhandbook',
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          path: './contents',
          remarkPlugins: [require('./src/remark/practice')],
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          // ShowLastUpdateAuthor: true,
          showLastUpdateTime: true,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        gtag: {
          trackingID: 'G-9F86L298EX',
        },
        blog: {
          authorsMapPath: 'authors.json',
          blogSidebarCount: 15,
          readingTime: ({ content }) => estimateMinutes(content),
          // Listing cards use post descriptions.
          onUntruncatedBlogPosts: 'ignore',
          feedOptions: {
            // Keep existing RSS and Atom IDs stable when links gain trailing slashes.
            async createFeedItems({ defaultCreateFeedItems, ...params }) {
              const items = await defaultCreateFeedItems(params);
              return items.map((item) => ({
                ...item,
                id: item.id.replace(/\/$/, ''),
              }));
            },
          },
        },
        sitemap: {
          ignorePatterns: [
            '/blog/',
            '/blog/a-glimpse-into-front-end-interviews/',
            '/blog/are-front-end-development-skills-enough-for-a-career/',
            '/blog/facebook-career-questions-and-answers/',
            '/blog/importance-of-communicating-effectively-as-engineers/',
            '/blog/front-end-career-questions/',
            '/blog/how-to-have-successful-software-engineering-internship/',
            '/blog/tags/career/',
            '/blog/tags/meta/',
            '/blog/tags/facebook/',
            '/algorithms/oop/',
            '/search/',
            '/resume-overview/',
            '/blog/archive/',
            '/blog/authors/',
          ],
        },
      },
    ],
  ],
  plugins: [
    PARTNER_BOXES_ARE_LIVE && partnerHoldback,
    [
      '@docusaurus/plugin-google-gtag',
      {
        id: 'universal-analytics',
        trackingID: 'UA-44622716-2',
        anonymizeIP: true,
      },
    ],
  ],
};
