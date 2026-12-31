import MDXComponents from '@theme-original/MDXComponents';
import PartnerBox, {
  WithoutPartnerBoxes,
} from '@site/src/components/PartnerBox';
import { PracticeDemo } from '@site/src/components/practice-demo';
import { PracticeProblem } from '@site/src/components/workbook/questions';
import { WorkbookCheck } from '@site/src/components/workbook/review';
import { affiliateRel, isAffiliateLink } from '@site/src/data/affiliateLinks';

const ThemeLink = MDXComponents.a;

function MDXLink(props) {
  if (isAffiliateLink(props.href)) {
    return <ThemeLink {...props} rel={affiliateRel} />;
  }
  if (/^https?:\/\//.test(props.href)) {
    // Docusaurus adds noreferrer too, which hides that the visit came from us.
    return <ThemeLink {...props} rel="noopener" />;
  }
  // Leave rel out otherwise: even undefined would replace Docusaurus's own.
  return <ThemeLink {...props} />;
}

export default {
  ...MDXComponents,
  a: MDXLink,
  PartnerBox,
  PracticeDemo,
  PracticeProblem,
  WithoutPartnerBoxes,
  WorkbookCheck,
};
