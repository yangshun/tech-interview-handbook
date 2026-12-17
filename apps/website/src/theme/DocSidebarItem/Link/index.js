import React from 'react';
import DocSidebarItemLink from '@theme-original/DocSidebarItem/Link';
import { readId, useProgress } from '@site/src/components/workbook/progress';

export default function SidebarLink(props) {
  const { docId, label } = props.item;
  const read = useProgress().completed.has(readId(docId));
  return (
    <DocSidebarItemLink
      {...props}
      data-read={read || undefined}
      aria-label={read ? label + ', read' : undefined}
    />
  );
}
