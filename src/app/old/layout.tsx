import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function ClassicLayout({ children }: { children: ReactNode }) {
  return <div className="classic-site">{children}</div>;
}
