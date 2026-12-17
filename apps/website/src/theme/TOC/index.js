import React from 'react';
import ReadingProgress from '@site/src/components/workbook/reading-progress';
import clsx from 'clsx';
import TOCItems from '@theme/TOCItems';
import styles from './styles.module.css';
import SidebarAd from '../../components/SidebarAd';

function PageSidebar({ className, children }) {
  return (
    <div className={clsx(styles.tableOfContents, 'thin-scrollbar', className)}>
      <div className={styles.promotion}>
        <SidebarAd position="table_of_contents" />
      </div>
      {children}
    </div>
  );
}

export default function TOC({ className, ...props }) {
  return (
    <PageSidebar className={className}>
      {className?.includes('theme-doc-toc-desktop') ? (
        <ReadingProgress />
      ) : (
        <h3>On this page</h3>
      )}
      <TOCItems
        {...props}
        linkClassName="table-of-contents__link toc-highlight"
        linkActiveClassName="table-of-contents__link--active"
      />
    </PageSidebar>
  );
}
