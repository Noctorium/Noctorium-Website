import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocLayout } from '@/components/doc-layout';
import { DOCS, docBySlug } from '@/lib/docs';

export const dynamicParams = false;

export function generateStaticParams() {
  return DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = docBySlug((await params).slug);
  return doc ? { title: `${doc.title} — Noctorium docs`, description: doc.summary } : {};
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const doc = docBySlug((await params).slug);
  if (!doc) notFound();
  return (
    <DocLayout title={doc.title} current={doc.slug}>
      <p className="lead">{doc.summary}</p>
      {doc.body}
    </DocLayout>
  );
}
