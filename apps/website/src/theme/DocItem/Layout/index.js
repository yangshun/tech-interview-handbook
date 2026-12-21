import React from 'react';
import ReadingProgress from '@site/src/components/workbook/reading-progress';
import { useChapter } from '@site/src/components/workbook/chapter';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import styles from './styles.module.css';
import SidebarAd from '../../../components/SidebarAd';

export default function DocItemLayout({ children }) {
  const { frontMatter, toc } = useDoc();
  const { className } = useChapter();
  const showToc = !frontMatter.hide_table_of_contents && toc.length > 0;
  return (
    <div className={`${styles.layout} ${className}`}>
      <ReadingProgress mobile={true} />
      <div className={styles.page}>
        <DocVersionBanner />
        <div className={styles.docItemContainer}>
          <article>
            <div className={styles.breadcrumbs}>
              <DocBreadcrumbs />
            </div>
            <DocVersionBadge />
            <DocItemContent mobileToc={showToc && <DocItemTOCMobile />}>
              {children}
            </DocItemContent>
            <DocItemFooter />
          </article>
          <DocItemPaginator />
          <div className="margin-top--lg">
            <SidebarAd position="docs_bottom" />
          </div>
        </div>
      </div>
      {showToc && <DocItemTOCDesktop />}
    </div>
  );
}
