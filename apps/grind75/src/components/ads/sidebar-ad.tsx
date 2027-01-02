import React from 'react';
import { RiArrowRightUpLine } from 'react-icons/ri';
import practice from '../../images/practice.svg';
import PartnerCard from './partner-card';

type Prop = Readonly<{ position: string }>;

function GreatFrontEnd({ position }: Prop) {
  return (
    <a
      className="group flex shrink-0 flex-col items-center rounded-2xl bg-[#f0ebff] px-3 pb-3.5 text-center dark:bg-[#342d49]"
      href="https://www.greatfrontend.com/prepare?gnrs=grind75&utm_source=grind75&utm_medium=referral"
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.gtag('event', `gfe.${position}.click`);
      }}>
      <img
        className="-mt-3 mb-1 h-13 w-auto"
        src={practice.src}
        width={practice.width}
        height={practice.height}
        alt=""
      />
      <strong className="text-[0.9375rem] leading-tight font-[750] tracking-[-0.035em] text-balance lg:text-base">
        Ace front&#8209;end interviews
      </strong>
      <span className="mt-1 text-[0.8125rem] leading-[1.35] text-balance text-ink/80">
        GreatFrontEnd is the best way to prepare, built by ex-staff engineers
        from Meta and Google.
      </span>
      <span className="button mt-2.5 w-full px-2 py-1.5 group-hover:bg-primary-dark">
        Get 20% off
        <RiArrowRightUpLine className="text-lg" aria-hidden="true" />
      </span>
    </a>
  );
}

export default React.memo(function SidebarAd({ position }: Prop) {
  return (
    <div className="flex h-screen flex-col gap-5 pt-8 pb-4">
      <GreatFrontEnd position={position} />
      <PartnerCard />
    </div>
  );
});
