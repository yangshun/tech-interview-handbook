import MDXComponents from '@theme-original/MDXComponents';
import PartnerBox, { HeldBackOnly } from '@site/src/components/PartnerBox';
import { PracticeDemo } from '@site/src/components/practice-demo';
import { PracticeProblem } from '@site/src/components/workbook/questions';
import { WorkbookCheck } from '@site/src/components/workbook/review';

export default {
  ...MDXComponents,
  HeldBackOnly,
  PartnerBox,
  PracticeDemo,
  PracticeProblem,
  WorkbookCheck,
};
