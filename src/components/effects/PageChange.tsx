"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

/**
 * A new page fades up as a view transition. The motion happens on the browser's snapshot, so no
 * transform is ever left on an ancestor of the page, and nothing waits for it.
 */
export function PageChange({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname} enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

export default PageChange;
