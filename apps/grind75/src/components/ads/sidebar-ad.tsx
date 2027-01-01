import clsx from 'clsx';
import React from 'react';
import { RiArrowRightUpLine } from 'react-icons/ri';
import practice from '../../images/practice.svg';
import resumeTemplates from '../../images/resume-templates.svg';
import useIsBrowser from '../hooks/use-is-browser';
import PartnerCard from './partner-card';

type Prop = Readonly<{ position: string }>;

function SponsorCard({
  className,
  event,
  href,
  art,
  title,
  copy,
  action,
}: Readonly<{
  className: string;
  event: string;
  href: string;
  art: { src: string };
  title: string;
  copy: string;
  action: string;
}>) {
  return (
    <a
      className={clsx(
        'group flex shrink-0 flex-col items-center rounded-2xl px-3 pb-3.5 text-center',
        className,
      )}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.gtag('event', event);
      }}>
      <img className="-mt-3 h-13" src={art.src} alt="" />
      <strong className="mt-1 text-[0.9375rem] leading-tight font-[750] tracking-[-0.035em] text-balance lg:text-base">
        {title}
      </strong>
      {/* A shorter window needs the room for the partner's card below. */}
      <span className="mt-1 text-[0.8125rem] leading-[1.35] text-balance text-ink/80 [@media(height<56rem)]:hidden">
        {copy}
      </span>
      <span className="button mt-2.5 w-full px-2 py-1.5 group-hover:bg-primary-dark">
        {action}
        <RiArrowRightUpLine className="text-lg" aria-hidden="true" />
      </span>
    </a>
  );
}

export default React.memo(function SidebarAd({ position }: Prop) {
  const isBrowser = useIsBrowser();

  return (
    <div className="flex h-screen flex-col gap-5 pt-8 pb-4">
      <SponsorCard
        className="bg-[#f0ebff] dark:bg-[#342d49]"
        event={`gfe.${position}.click`}
        href="https://www.greatfrontend.com/prepare?gnrs=grind75&utm_source=grind75&utm_medium=referral"
        art={practice}
        title="Practice on GreatFrontEnd"
        copy="Front end interview prep by ex-Meta and Google engineers."
        action="Get 20% off"
      />
      <SponsorCard
        className="bg-[#ffebdb] dark:bg-[#422e2b]"
        event={`faangtechleads.${position}.click`}
        href={`https://www.faangtechleads.com?utm_source=grind75&utm_medium=referral&utm_content=${position}`}
        art={resumeTemplates}
        title="Build your resume"
        copy="FAANG-quality templates and examples."
        action="Get 70% off"
      />
      {/* Which version it shows depends on progress saved in localStorage. */}
      {isBrowser && <PartnerCard />}
    </div>
  );
});
