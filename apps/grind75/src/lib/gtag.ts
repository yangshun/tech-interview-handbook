export const GA_TRACKING_ID_TIH_UA = 'UA-44622716-2';
export const GA_TRACKING_ID_TIH = 'G-9F86L298EX';
export const GA_TRACKING_ID_GRIND_75 = 'G-0SDD3VMMGR';

// https://developers.google.com/analytics/devguides/collection/gtagjs/pages
export function pageview(url: string) {
  window.gtag('config', GA_TRACKING_ID_GRIND_75, {
    page_path: url,
  });
  window.gtag('config', GA_TRACKING_ID_TIH, {
    page_path: url,
  });
  window.gtag('config', GA_TRACKING_ID_TIH_UA, {
    page_path: url,
  });
}

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export function event({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category: string;
  label: string;
  value: string;
}) {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value,
  });
}
