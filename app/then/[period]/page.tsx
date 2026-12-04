import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ThenReader from '@/lib/components/ThenReader';
import { ENTRIES, ARCHIVE, entryByPeriod } from '@/content/now';

export const dynamic = 'error';

export function generateStaticParams() {
  return ARCHIVE.map((e) => ({ period: e.period }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ period: string }>;
}): Promise<Metadata> {
  const { period } = await params;
  const entry = entryByPeriod(period);
  if (!entry) return { title: 'Then' };
  return {
    title: `Then — ${entry.label}`,
    description: `What Adam was doing in ${entry.label}.`,
    alternates: { canonical: `/then/${period}/` },
  };
}

export default async function ThenEntryPage({
  params,
}: {
  params: Promise<{ period: string }>;
}) {
  const { period } = await params;
  const entry = entryByPeriod(period);
  if (!entry || entry.period === ENTRIES[0].period) notFound();

  return <ThenReader initialPeriod={period} />;
}
