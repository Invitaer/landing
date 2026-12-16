import Link from 'next/link';
import { DEMOS } from '@/lib/demos';
import Reveal from './Reveal';

export default function Templates() {
  return (
    <section id="plantillas" className="scroll-mt-24 bg-ink py-28 text-cream">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-center text-sm uppercase tracking-[0.3em] text-gold">Plantillas</p>
          <h2 className="mt-4 text-center font-serif text-4xl md:text-5xl">
            Mira cómo se verá tu invitación
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-cream/70">
            Abre cualquier diseño con datos de ejemplo y recórrelo como lo haría tu invitado.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {DEMOS.map((demo, i) => {
            const available = demo.invitation !== null;
            const card = (
              <article className="group relative h-full overflow-hidden rounded-3xl bg-cream/5 ring-1 ring-cream/10 transition hover:ring-gold/60">
                <div className="relative h-64 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={demo.image}
                    alt={demo.title}
                    loading="lazy"
                    className={`h-full w-full object-cover transition duration-700 group-hover:scale-110 ${available ? '' : 'grayscale'}`}
                  />
                  <span
                    className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-medium text-white"
                    style={{ backgroundColor: demo.accent }}
                  >
                    {demo.eventLabel}
                  </span>
                  {!available && (
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/60 font-serif text-2xl">
                      Próximamente
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl">{demo.title}</h3>
                  <p className="mt-2 text-sm text-cream/70">{demo.description}</p>
                  {available && (
                    <p className="mt-4 text-sm font-medium text-gold">
                      Ver demo <span className="inline-block transition group-hover:translate-x-1">→</span>
                    </p>
                  )}
                </div>
              </article>
            );
            return (
              <Reveal key={demo.id} delay={(i % 3) * 150} variant="zoom">
                {available ? (
                  <Link href={`/demo/${demo.id}`} className="block h-full">
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
