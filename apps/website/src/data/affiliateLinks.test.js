import { expect, test } from 'vite-plus/test';
import { isAffiliateLink } from './affiliateLinks';

test.each([
  'https://www.designgurus.io/course/grokking-the-coding-interview?aff=abc',
  'https://www.educative.io/courses/grokking-comp-negotiation?aff=abc',
  'https://www.faangtechleads.com?utm_source=handbook&aff=abc',
  'https://bytebytego.com?fpr=abc',
  'https://shareasale.com/r.cfm?b=1&u=2&m=3&urllink=&afftrack=',
  'https://www.tryexponent.com/courses/behavioral?ref=abc',
  'https://www.levels.fyi/services/?ref=abc&utm_source=handbook',
])('%s is an affiliate link', (href) => {
  expect(isAffiliateLink(href)).toBe(true);
});

test.each([
  ['no tag', 'https://www.faangtechleads.com/resume/skills'],
  ["another host's tag", 'https://bytebytego.com?aff=abc'],
  ['tag only in the fragment', 'https://www.levels.fyi/#?ref=abc'],
  ['host not listed', 'https://example.com/?ref=abc'],
  ['listed host in the path', 'https://example.com/www.levels.fyi?ref=abc'],
  ['relative address', '/resume/?ref=abc'],
  ['anchor', '#ref'],
  ['email', 'mailto:someone@example.com?ref=abc'],
  ['invalid address', 'https://'],
  ['no address', undefined],
])('%s is not an affiliate link', (_, href) => {
  expect(isAffiliateLink(href)).toBe(false);
});
