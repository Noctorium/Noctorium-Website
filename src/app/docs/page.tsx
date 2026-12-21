import type { Metadata } from 'next';
import Link from 'next/link';
import { DocLayout } from '@/components/doc-layout';
import { DOCS } from '@/lib/docs';

export const metadata: Metadata = {
  title: 'Docs — Noctorium',
  description: 'How to use Noctorium: getting started, music services, your account, Connect, front ends and more.',
};

function Cards({ group }: { group: 'use' | 'build' }) {
  return (
    <div className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
      {DOCS.filter((d) => d.group === group).map((d) => (
        <Link key={d.slug} href={`/docs/${d.slug}`} className="surface-card block p-5">
          <span className="font-semibold text-foreground">{d.title}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{d.summary}</span>
        </Link>
      ))}
    </div>
  );
}

export default function DocsIndex() {
  return (
    <DocLayout title="Docs">
      <p>How to get the most out of Noctorium, on every device. Something missing? Ask on Discord.</p>
      <h2>Using Noctorium</h2>
      <Cards group="use" />
      <h2>Building on Noctorium</h2>
      <Cards group="build" />
    </DocLayout>
  );
}
