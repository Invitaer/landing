import Reveal from './Reveal';

const PILLARS = [
  {
    icon: '💌',
    title: 'Qué es',
    text: 'Invitae es una plataforma para crear invitaciones digitales de eventos sociales. Cada invitación es una página web con tu historia, la ceremonia, la recepción, la mesa de regalos, el código de vestimenta y mucho más.',
  },
  {
    icon: '🎯',
    title: 'Nuestro objetivo',
    text: 'Que organizar a tus invitados sea tan bonito como el evento. Queremos reemplazar las invitaciones impresas y las listas a mano por una experiencia personal, sustentable y fácil de compartir.',
  },
  {
    icon: '📊',
    title: 'Para quién',
    text: 'Para novios, familias y anfitriones que quieren saber quién viene sin perseguir a nadie: cada invitado confirma desde su propio enlace y tú ves el avance al momento.',
  },
];

export default function About() {
  return (
    <section id="que-es" className="scroll-mt-24 bg-white py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-center font-serif text-4xl text-ink md:text-5xl">
            Una invitación que también organiza
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 150}>
              <article className="h-full rounded-3xl border border-sand bg-cream p-8 transition hover:-translate-y-1 hover:shadow-xl">
                <span className="text-4xl">{pillar.icon}</span>
                <h3 className="mt-6 font-serif text-2xl text-ink">{pillar.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/70">{pillar.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
