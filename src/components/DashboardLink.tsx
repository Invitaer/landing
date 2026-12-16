'use client';

import { type ReactNode, useEffect, useState } from 'react';
import { userDashboardUrl } from '@/lib/urls';

/** Link into the user dashboard, resolved on the client because the fallback depends on the current host. */
export default function DashboardLink({
  path,
  className,
  children,
}: {
  path: string;
  className?: string;
  children: ReactNode;
}) {
  const [href, setHref] = useState<string | undefined>(undefined);
  useEffect(() => setHref(`${userDashboardUrl()}${path}`), [path]);
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
