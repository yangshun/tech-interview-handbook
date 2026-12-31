import clsx from 'clsx';
import React from 'react';
import useIsBrowser from '../hooks/use-is-browser';
import PartnerCard from './partner-card';

type Prop = Readonly<{ position: string }>;

const commonClassname = 'block py-6 px-4 sm:px-6 text-xs text-white transition';

function FAANGTechLeads({ position }: Prop) {
  return (
    <a
      className={clsx(commonClassname, 'bg-rose-500 hover:bg-rose-600')}
      href={`https://www.faangtechleads.com?utm_source=grind75&utm_medium=referral&utm_content=${position}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.gtag('event', `faangtechleads.${position}.click`);
      }}>
      <strong className="text-xs block mb-1">
        Craft the Perfect Resume for FAANG
      </strong>
      <div className="hidden lg:block">
        Save time crafting your resume with FAANG Tech Leads&apos;{' '}
        <u>FAANG-quality resume templates and examples</u> which have helped
        many Software Engineers get interviews at top Bay Area companies. Grab
        them now for a <u>whopping 70% off</u>!
      </div>
      <div className="block lg:hidden">
        Grab FAANG-quality resume templates and examples now for a{' '}
        <u>whopping 70% off</u>!
      </div>
    </a>
  );
}

function GreatFrontEnd({ position }: Prop) {
  return (
    <a
      className={clsx(commonClassname, 'bg-indigo-500 hover:bg-indigo-600')}
      href="https://www.greatfrontend.com/prepare?gnrs=grind75&utm_source=grind75&utm_medium=referral"
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.gtag('event', `gfe.${position}.click`);
      }}>
      <strong className="text-xs block mb-1">
        GreatFrontEnd – Front End Interview preparation
      </strong>
      Built by ex-staff engineers from Meta and Google, <u>GreatFrontEnd</u> is
      the best way to prepare for a Front End Engineering interview.{' '}
      <u>Join today for a 20% discount!</u>
    </a>
  );
}

export default React.memo(function SidebarAd({ position }: Prop) {
  const isBrowser = useIsBrowser();

  return (
    <div className="flex h-screen flex-col">
      <GreatFrontEnd position={position} />
      <FAANGTechLeads position={position} />
      {/* Which version it shows depends on progress saved in localStorage. */}
      {isBrowser && <PartnerCard />}
    </div>
  );
});
