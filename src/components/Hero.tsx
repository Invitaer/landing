import Reveal from './Reveal';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* Decorative blobs move at different speeds while scrolling */}
      <div
        aria-hidden
        className="parallax-slow absolute -left-32 top-20 h-96 w-96 rounded-full bg-blush/50 blur-3xl"
      />
      <div
        aria-hidden
        className="parallax-fast absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-gold/25 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        <div>
          <Reveal>
            <p className="text-sm uppercase tracking-[0.3em] text-gold-dark">
              Invitaciones digitales
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 font-serif text-5xl leading-tight text-ink md:text-6xl">
              Tu evento merece una invitación inolvidable
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 max-w-lg text-lg text-ink/70">
              Diseña la invitación de tu boda, XV años o celebración, envíala a cada invitado con
              su nombre y recibe sus confirmaciones en tiempo real. Sin papel, sin hojas de cálculo.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#registro"
                className="rounded-full bg-gold px-8 py-4 font-medium text-white shadow-lg shadow-gold/30 transition hover:-translate-y-0.5 hover:bg-gold-dark"
              >
                Crear mi invitación
              </a>
              <a
                href="#plantillas"
                className="rounded-full border border-ink/20 px-8 py-4 font-medium text-ink transition hover:border-ink"
              >
                Ver plantillas
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal variant="zoom" delay={200}>
          <div className="relative mx-auto w-64 animate-float md:w-72">
            <div className="rounded-[2.5rem] border-8 border-ink bg-ink shadow-2xl">
              <div className="overflow-hidden rounded-[2rem] bg-cream">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=700&auto=format&fit=crop"
                  alt="Pareja de novios en una invitación de boda"
                  className="h-72 w-full object-cover"
                />
                <div className="space-y-2 p-6 text-center">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Nos casamos</p>
                  <p className="font-serif text-2xl">Susan &amp; Nacho</p>
                  <p className="text-sm text-ink/60">24 · Octubre · 2027</p>
                  <div className="mx-auto mt-4 w-fit rounded-full bg-gold px-4 py-2 text-xs text-white">
                    Confirmar asistencia
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
