import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DemoFrame from '@/components/DemoFrame';
import { DEMOS, findDemo } from '@/lib/demos';

interface Props {
  params: Promise<{ design: string }>;
}

export function generateStaticParams() {
  return DEMOS.filter((demo) => demo.invitation).map((demo) => ({ design: demo.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const demo = findDemo((await params).design);
  return { title: demo ? `Demo ${demo.title} · Invitae` : 'Invitae' };
}

export default async function DemoPage({ params }: Props) {
  const demo = findDemo((await params).design);
  if (!demo?.invitation) notFound();

  return (
    <div className="flex h-screen flex-col bg-ink">
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-cream">
        <Link href="/#plantillas" className="text-cream/70 transition hover:text-cream">
          ← Volver
        </Link>
        <p className="truncate">
          <span className="text-cream/60">Demo:</span> {demo.title}{' '}
          <span className="hidden text-cream/40 sm:inline">· datos de ejemplo</span>
        </p>
        <Link
          href="/#registro"
          className="shrink-0 rounded-full bg-gold px-4 py-2 font-medium text-white transition hover:bg-gold-dark"
        >
          Crear la mía
        </Link>
      </div>
      <div className="flex-1 overflow-hidden rounded-t-2xl bg-cream">
        <DemoFrame demoId={demo.id} />
      </div>
    </div>
  );
}
