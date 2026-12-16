import Reveal from './Reveal';

const STEPS = [
  {
    title: 'Crea tu cuenta',
    text: 'Regístrate con tu correo y confírmalo desde el enlace que te enviamos.',
  },
  {
    title: 'Elige y personaliza tu diseño',
    text: 'Escoge una plantilla, completa tus datos y muestra u oculta secciones con vista previa en vivo.',
  },
  {
    title: 'Agrega a tus invitados',
    text: 'Cada invitado recibe un enlace personal con su nombre y sus pases asignados.',
  },
  {
    title: 'Comparte y recibe confirmaciones',
    text: 'Envía las invitaciones por WhatsApp y sigue en tu panel quién confirmó y quién no.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-24 py-28">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <p className="text-center text-sm uppercase tracking-[0.3em] text-gold-dark">
            Cómo funciona
          </p>
          <h2 className="mt-4 text-center font-serif text-4xl text-ink md:text-5xl">
            De la idea a la confirmación en cuatro pasos
          </h2>
        </Reveal>
        <ol className="relative mt-20 space-y-14 border-l border-gold/40 pl-10 md:mx-auto md:max-w-2xl">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal variant={i % 2 === 0 ? 'left' : 'right'}>
                <span className="absolute -left-[3.6rem] flex h-9 w-9 items-center justify-center rounded-full bg-gold font-serif text-white shadow-md">
                  {i + 1}
                </span>
                <h3 className="font-serif text-2xl text-ink">{step.title}</h3>
                <p className="mt-2 text-ink/70">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
