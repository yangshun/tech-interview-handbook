import React from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiDoubleQuotesL,
} from 'react-icons/ri';

import PartnerBox from '@site/src/components/PartnerBox';
import TopicDirectory from '@site/src/components/workbook/TopicDirectory';
import GitHubButton from '@site/src/components/github-stars';
import { PracticeVideo } from '@site/src/components/practice-demo';
import authors from '@site/blog/authors.json';
import { repositoryUrl, discordUrl } from '@site/src/data/links';
import { algorithmTopics } from '@site/src/data/algorithmTopics';
import { affiliateRel } from '@site/src/data/affiliateLinks';
import successStories from '@site/src/data/successStories';

const BLIND_75_URL =
  'https://www.teamblind.com/post/New-Year-Gift---Curated-List-of-Top-75-LeetCode-Questions-to-Save-Your-Time-OaM1orEU';

const firstCommitUrl = `${repositoryUrl}/commit/2182a70770d6df87b6bd36de3fe043142955b0ce`;
const published = '2017-09-20';
const author = {
  '@type': 'Person',
  name: authors.yangshun.name,
  url: authors.yangshun.socials.linkedin,
  sameAs: [authors.yangshun.url, 'https://www.yangshuntay.com/'],
};

export default function Home() {
  const { siteConfig = {} } = useDocusaurusContext();
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.title,
    url: `${siteConfig.url}/`,
    mainEntity: {
      '@type': 'Book',
      name: siteConfig.title,
      author,
      datePublished: published,
      isAccessibleForFree: true,
      sameAs: repositoryUrl,
    },
  };

  return (
    <Layout
      title="Technical Interview Guide for Busy Engineers"
      description={siteConfig.tagline}>
      <Head>
        <meta property="og:site_name" content={website.name} />
        <script type="application/ld+json">
          {JSON.stringify(website).replace(/</g, '\\u003c')}
        </script>
      </Head>
      <main className={styles.home}>
        <HeroSection />
        <div className={styles.container}>
          <PartnerBox name="home" />
        </div>
        <HandbookStats />
        <TopicsSection />
        <GreatFrontEndSection />
        <AuthorSection />
        <StudySection />
        <SuccessStoriesSection />
        <GetInvolvedSection />
      </main>
    </Layout>
  );
}

function HeroSection() {
  const { siteConfig = {} } = useDocusaurusContext();

  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className={styles.heroLayout}>
        <div>
          <h1 className="hero__title">{siteConfig.title}</h1>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <p className={styles.byline}>
            By <Link href={author.url}>{author.name}</Link>, creator of{' '}
            <Link href={BLIND_75_URL}>Blind 75</Link> and{' '}
            <Link href="https://www.techinterviewhandbook.org/grind75/">
              Grind 75
            </Link>
            .
          </p>
          <div className={styles.buttons}>
            <Link
              className="button button--primary button--lg"
              to="/software-engineering-interview-guide/">
              Start reading <RiArrowRightLine aria-hidden="true" />
            </Link>
            <GitHubButton large={true} />
          </div>
          <p className={styles.heroNote}>
            <strong>
              Free and <Link href={repositoryUrl}>open source</Link>.
            </strong>{' '}
            Follow the{' '}
            <Link to="/coding-interview-study-plan/">12-week study plan</Link>.
          </p>
        </div>
        <img
          alt={siteConfig.title}
          className={styles.heroBannerLogo}
          src={useBaseUrl('img/logo.svg')}
        />
      </div>
    </header>
  );
}

function HandbookStats() {
  const { siteConfig } = useDocusaurusContext();
  const artPath = useBaseUrl('img/stats/');
  const stats = [
    {
      label: 'Interactive guides',
      value: Object.keys(siteConfig.customFields.readingMinutes).length,
      art: 'guides',
    },
    { label: 'Algorithm topics', value: algorithmTopics.length, art: 'topics' },
    { label: 'First published', value: published.slice(0, 4), art: 'calendar' },
    { label: 'Free to read', value: '100%', art: 'free' },
  ];

  return (
    <dl
      className={clsx(styles.container, styles.stats)}
      aria-label="Handbook at a glance">
      {stats.map(({ label, value, art }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <img src={`${artPath}${art}.svg`} alt="" width={112} height={96} />
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const topics = [
  {
    title: 'Résumés',
    to: '/resume/',
    art: 'resume',
    description: 'Show the impact of your work in a single bullet.',
  },
  {
    title: 'Coding interviews',
    to: '/coding-interview-prep/',
    art: 'ui',
    description: 'Talk through a solution, write code and test it.',
  },
  {
    title: 'Algorithms',
    to: '/algorithms/study-cheatsheet/',
    art: 'algorithms',
    description: 'Learn when to use a sliding window or a heap.',
  },
  {
    title: 'System design',
    to: '/system-design/',
    art: 'design',
    description: 'Design a chat service that works at scale.',
  },
  {
    title: 'Behavioral interviews',
    to: '/behavioral-interview-questions/',
    art: 'behavioral',
    description: 'Rehearse answers to real interview questions.',
  },
  {
    title: 'Job offers',
    to: '/understanding-compensation/',
    art: 'companies',
    description: 'Compare pay, equity and growth opportunities.',
  },
];

function TopicsSection() {
  const artPath = useBaseUrl('img/topics/');

  return (
    <section
      className={clsx(styles.container, styles.topics)}
      aria-labelledby="topics">
      <h2 id="topics">
        What’s <span className={styles.highlight}>inside</span>
      </h2>
      <div className={styles.topicGrid}>
        {topics.map(({ title, to, art, description }) => (
          <Link key={to} to={to} className={clsx(styles.topic, styles[art])}>
            <h3>{title}</h3>
            <p>{description}</p>
            <RiArrowRightLine
              className={styles.topicArrow}
              aria-hidden="true"
            />
            <img src={`${artPath}${art}.svg`} width={160} height={150} alt="" />
          </Link>
        ))}
      </div>
      <p className={styles.resumeLink}>
        Working on your résumé?{' '}
        <Link
          href="https://www.faangtechleads.com?utm_source=techinterviewhandbook&utm_medium=referral&utm_content=homepage&aff=1e80c401fe7e2"
          rel={affiliateRel}
          className="book-link"
          onClick={() =>
            window.gtag?.('event', 'faangtechleads.homepage.click')
          }>
          Browse templates from FAANG Tech Leads{' '}
          <RiArrowRightUpLine aria-hidden="true" />
        </Link>
      </p>
    </section>
  );
}

function AuthorSection() {
  return (
    <section
      id="about"
      className={clsx(styles.container, styles.author)}
      aria-labelledby="author">
      <div className={styles.portrait}>
        <img
          alt={author.name}
          src={useBaseUrl('img/authors/yangshun.webp')}
          width={160}
          height={160}
          loading="lazy"
        />
      </div>
      <div>
        <h2 id="author">
          Meet the <span className={styles.highlight}>author</span>
        </h2>
        <p>
          Hi, I’m <Link href={author.url}>{author.name}</Link>, a former staff
          engineer at Meta. I created Blind&nbsp;75 and Grind&nbsp;75 to help
          you choose which coding problems to practice.
        </p>
        <p>
          I started the{' '}
          <Link href={firstCommitUrl}>Tech Interview Handbook</Link> in 2017
          because most guides focused on algorithms. I wanted to help you
          prepare for the rest of the interview process, from talking through a
          disagreement with a teammate to negotiating an offer.
        </p>
      </div>
    </section>
  );
}

function StudySection() {
  return (
    <section
      className={clsx(styles.container, styles.study)}
      aria-labelledby="study">
      <h2 id="study">
        Study <span className={styles.highlight}>algorithms</span>
      </h2>
      <Link
        to="/coding-interview-study-plan/"
        className={clsx(styles.browse, 'book-link')}>
        Open the 12-week study plan <RiArrowRightLine aria-hidden="true" />
      </Link>
      <TopicDirectory />
    </section>
  );
}

function GreatFrontEndSection() {
  return (
    <section
      className={clsx(styles.container, styles.practice)}
      aria-labelledby="practice">
      <div>
        <h2 id="practice">Practice front&#8209;end interviews</h2>
        <p>
          Write code in your browser on{' '}
          <Link href="https://www.greatfrontend.com/?fpr=yangshun&utm_source=techinterviewhandbook&utm_medium=referral&utm_content=homepage">
            GreatFrontEnd
          </Link>
          , run automated tests, and compare your approach with solutions from
          experienced interviewers.
        </p>
        <Link
          className="button button--primary"
          href="https://www.greatfrontend.com/questions?fpr=yangshun&utm_source=techinterviewhandbook&utm_medium=referral&utm_content=homepage"
          onClick={() =>
            window.gtag?.('event', 'greatfrontend.homepage.prepare.click')
          }>
          Practice on GreatFrontEnd <RiArrowRightUpLine aria-hidden="true" />
        </Link>
      </div>
      <PracticeVideo
        label="Solving Debounce in JavaScript on GreatFrontEnd, running both tests, and comparing code with the official solution"
        poster="videos/debounce.webp"
        src="videos/debounce.mp4"
      />
    </section>
  );
}

function SuccessStoriesSection() {
  return (
    <section
      className={clsx(styles.container, styles.stories)}
      aria-labelledby="stories">
      <h2 id="stories">
        What <span className={styles.highlight}>readers</span> say
      </h2>
      <div className={styles.quotes}>
        {successStories.map(({ name, quote, title, thumbnail, url }) => (
          <figure key={name} className={styles.story}>
            <RiDoubleQuotesL aria-hidden="true" />
            <blockquote>{quote}</blockquote>
            <figcaption>
              <img
                alt=""
                src={thumbnail}
                width={44}
                height={44}
                loading="lazy"
              />
              <div>
                <strong>{url ? <Link href={url}>{name}</Link> : name}</strong>
                <span>{title}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
      <Link
        href={`${repositoryUrl}/edit/main/apps/website/src/data/successStories.js`}
        className={clsx(styles.share, 'book-link')}>
        Share your story <RiArrowRightUpLine aria-hidden="true" />
      </Link>
    </section>
  );
}

function GetInvolvedSection() {
  return (
    <section className={styles.involved} aria-labelledby="get-involved">
      <div className={styles.container}>
        <h2 id="get-involved">Get involved</h2>
        <p>
          Join the <Link href={discordUrl}>Discord community</Link>, explore the{' '}
          <Link href="https://www.frontendinterviewhandbook.com">
            Front End Interview Handbook
          </Link>{' '}
          or help our{' '}
          <Link href={`${repositoryUrl}/graphs/contributors`}>
            contributors
          </Link>{' '}
          <Link href={repositoryUrl}>improve the guides on GitHub</Link>.
        </p>
        <p>
          To support the handbook,{' '}
          <Link to="/advertise/">view sponsorship options</Link> or{' '}
          <a href="mailto:contact@techinterviewhandbook.org">get in touch</a>.
        </p>
        <Link
          className="button button--primary button--lg"
          to="/software-engineering-interview-guide/">
          Start reading <RiArrowRightLine aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
