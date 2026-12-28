import MDXComponents from '@theme-original/MDXComponents';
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
  PracticeDemo,
  PracticeProblem,
  WorkbookCheck,
};
