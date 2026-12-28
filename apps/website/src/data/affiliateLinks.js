// Each host, with the query parameter that marks its links as affiliate links.
const affiliateParams = {
  'www.designgurus.io': 'aff',
  'www.educative.io': 'aff',
  'www.faangtechleads.com': 'aff',
  'bytebytego.com': 'fpr',
  'shareasale.com': 'm',
  'www.tryexponent.com': 'ref',
  'www.levels.fyi': 'ref',
};

export const affiliateRel = 'sponsored noopener noreferrer';

export function isAffiliateLink(href) {
  // Relative links and anchors have no host.
  if (!/^https?:\/\//.test(href)) {
    return false;
  }
  try {
    const { hostname, searchParams } = new URL(href);
    const param = affiliateParams[hostname];
    return param !== undefined && searchParams.has(param);
  } catch {
    return false;
  }
}
