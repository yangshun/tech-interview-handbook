import MDXComponents from '@theme-original/MDXComponents';
import PartnerBox, { HeldBackOnly } from '@site/src/components/PartnerBox';
import { PracticeDemo } from '@site/src/components/practice-demo';
import { PracticeProblem } from '@site/src/components/workbook/questions';
import { WorkbookCheck } from '@site/src/components/workbook/review';
import { affiliateRel, isAffiliateLink } from '@site/src/data/affiliateLinks';

const ThemeLink = MDXComponents.a;

function MDXLink(props) {
  // Leave rel out otherwise: even undefined would replace Docusaurus's own.
  return isAffiliateLink(props.href) ? (
    <ThemeLink {...props} rel={affiliateRel} />
  ) : (
    <ThemeLink {...props} />
  );
}

export default {
  ...MDXComponents,
  a: MDXLink,
  HeldBackOnly,
  PartnerBox,
  PracticeDemo,
  PracticeProblem,
  WorkbookCheck,
};
