import { PARTNER_BOXES_ARE_LIVE } from '../../src/components/PartnerBox/boxes';
import partnerBox from './partner-box.html';

const SOURCE_HOST = 'https://grind75.pages.dev';

export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const newURL = SOURCE_HOST + url.pathname + url.search;
  const response = await fetch(newURL, request);

  const isPage = response.headers.get('content-type')?.startsWith('text/html');
  if (!PARTNER_BOXES_ARE_LIVE || !isPage) {
    return response;
  }
  return new HTMLRewriter()
    .on('body', {
      element(body) {
        body.append(partnerBox, { html: true });
      },
    })
    .transform(response);
}
