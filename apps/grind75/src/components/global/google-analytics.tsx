'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import * as gtag from '../../lib/gtag';

export default function GoogleAnalytics() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname == null) {
      return;
    }

    gtag.pageview(pathname);
  }, [pathname]);

  return (
    <>
      {/* Global Site Tag (gtag.js) - Google Analytics */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID_GRIND_75}`}
      />
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID_TIH}`}
      />
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID_TIH_UA}`}
      />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gtag.GA_TRACKING_ID_GRIND_75}', {
              page_path: window.location.pathname,
            });
            gtag('config', '${gtag.GA_TRACKING_ID_TIH}', {
              page_path: window.location.pathname,
            });
            gtag('config', '${gtag.GA_TRACKING_ID_TIH_UA}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
